'use client';

import { useState, useEffect } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';

interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
  coins: number;
  isVerified: boolean;
  plan: {
    type: 'free' | 'monthly' | 'yearly';
    startDate?: string;
    endDate?: string;
    isActive: boolean;
  };
  isBlocked: boolean;
  createdAt: string;
  lastLogin?: string;
}

interface ExtendedUser {
  role?: string;
  isBlocked?: boolean;
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingPlan, setUpdatingPlan] = useState<string | null>(null);
  const [updatingCoins, setUpdatingCoins] = useState<string | null>(null);
  const [editingCoins, setEditingCoins] = useState<string | null>(null);
  const [tempCoins, setTempCoins] = useState<{ [key: string]: number }>({});
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [filterPlan, setFilterPlan] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const handleLogout = async () => {
    await signOut({ callbackUrl: '/auth/login' });
  };

  useEffect(() => {
    if (status === 'loading') return;

    if (!session) {
      router.push('/auth/login');
      return;
    }

    // Check if user is admin
    if ((session.user as ExtendedUser)?.role !== 'admin') {
      router.push('/');
      return;
    }

    fetchUsers();
  }, [session, status, router]);

  const fetchUsers = async () => {
    try {
      const response = await fetch('/api/admin/users');
      if (response.ok) {
        const data = await response.json();
        setUsers(data.users);
      } else {
        console.error('Failed to fetch users:', response.status);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBlockUser = async (userId: string, isBlocked: boolean) => {
    try {
      const response = await fetch(`/api/admin/users/${userId}/block`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ isBlocked }),
      });

      if (response.ok) {
        const updatedUser = await response.json();

        // Update the local state with the complete updated user data
        // The block API returns { user: { ... } } structure
        const newBlockedStatus = updatedUser.user?.isBlocked ?? isBlocked;
        setUsers(
          users.map((user) =>
            user._id === userId
              ? { ...user, isBlocked: newBlockedStatus }
              : user
          )
        );

        // Show success message
        alert(`User ${isBlocked ? 'blocked' : 'unblocked'} successfully!`);

        // Refresh the user list to ensure data consistency
        setTimeout(() => {
          fetchUsers();
        }, 500);
      } else {
        const errorData = await response.json();
        alert(
          `Failed to update user status: ${errorData.error || 'Unknown error'}`
        );
      }
    } catch (error) {
      console.error('Error updating user:', error);
      alert('Error updating user status. Please try again.');
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (
      !confirm(
        'Are you sure you want to delete this user? This action cannot be undone.'
      )
    ) {
      return;
    }

    try {
      const response = await fetch(`/api/admin/users/${userId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setUsers(users.filter((user) => user._id !== userId));
      }
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  };

  const handleUpdatePlan = async (userId: string, planType: string) => {
    try {
      console.log(`Updating plan for user ${userId} to ${planType}`);
      setUpdatingPlan(userId);

      const response = await fetch(`/api/admin/users/${userId}/plan`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ planType }),
      });

      if (response.ok) {
        const updatedUser = await response.json();
        console.log('Plan update response:', updatedUser);

        // The plan API returns { plan: { ... } } structure
        if (!updatedUser.plan) {
          alert('Plan update response missing plan data. Refreshing...');
          fetchUsers();
          return;
        }

        // Update the local state immediately
        setUsers(
          users.map((user) =>
            user._id === userId ? { ...user, plan: updatedUser.plan } : user
          )
        );

        console.log('Updated local state for user:', userId);

        // Show success message
        alert(`Plan updated successfully to ${planType}!`);

        // Force a complete refresh after a short delay
        setTimeout(() => {
          console.log('Refreshing user list...');
          fetchUsers();
        }, 1000);
      } else {
        const errorData = await response.json();
        console.error('Plan update failed:', errorData);
        alert(`Failed to update plan: ${errorData.error || 'Unknown error'}`);
        // Refresh to show current state
        fetchUsers();
      }
    } catch (error) {
      console.error('Error updating user plan:', error);
      alert('Error updating user plan. Please try again.');
      // Refresh to show current state
      fetchUsers();
    } finally {
      setUpdatingPlan(null);
    }
  };

  const handleUpdateCoins = async (userId: string, newCoins: number) => {
    try {
      console.log(`Updating coins for user ${userId} to ${newCoins}`);
      setUpdatingCoins(userId);

      const response = await fetch(`/api/admin/users/${userId}/coins`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ coins: newCoins }),
      });

      if (response.ok) {
        const updatedUser = await response.json();
        console.log('Coins update response:', updatedUser);

        // Update the local state immediately
        setUsers(
          users.map((user) =>
            user._id === userId ? { ...user, coins: updatedUser.coins } : user
          )
        );

        console.log('Updated local state for user:', userId);

        // Show success message
        alert(`Coins updated successfully to ${newCoins}!`);

        // Exit edit mode
        setEditingCoins(null);
        setTempCoins((prev) => {
          const newTemp = { ...prev };
          delete newTemp[userId];
          return newTemp;
        });

        // Force a complete refresh after a short delay
        setTimeout(() => {
          console.log('Refreshing user list...');
          fetchUsers();
        }, 1000);
      } else {
        const errorData = await response.json();
        console.error('Coins update failed:', errorData);
        alert(`Failed to update coins: ${errorData.error || 'Unknown error'}`);
        // Refresh to show current state
        fetchUsers();
      }
    } catch (error) {
      console.error('Error updating user coins:', error);
      alert('Error updating user coins. Please try again.');
      // Refresh to show current state
      fetchUsers();
    } finally {
      setUpdatingCoins(null);
    }
  };

  const handleStartEditCoins = (userId: string, currentCoins: number) => {
    setEditingCoins(userId);
    setTempCoins((prev) => ({ ...prev, [userId]: currentCoins }));
  };

  const handleCancelEditCoins = (userId: string) => {
    setEditingCoins(null);
    setTempCoins((prev) => {
      const newTemp = { ...prev };
      delete newTemp[userId];
      return newTemp;
    });
  };

  const handleSaveCoins = (userId: string) => {
    const newCoins = tempCoins[userId];
    if (newCoins !== undefined && newCoins >= 0) {
      handleUpdateCoins(userId, newCoins);
    }
  };

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    const matchesPlan = filterPlan === 'all' || user?.plan?.type === filterPlan;
    const matchesStatus =
      filterStatus === 'all' ||
      (filterStatus === 'blocked' && user.isBlocked) ||
      (filterStatus === 'active' && !user.isBlocked);

    return matchesSearch && matchesRole && matchesPlan && matchesStatus;
  });

  if (status === 'loading' || loading) {
    return (
      <div className='min-h-screen bg-prprimary flex items-center justify-center'>
        <div className='text-center'>
          <div className='w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4'></div>
          <p className='text-white'>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-prprimary p-6'>
      <div className='max-w-7xl mx-auto'>
        {/* Header */}
        <div className='mb-8'>
          <div className='flex justify-between items-start'>
            <div>
              <h1 className='text-3xl font-bold text-white mb-2'>
                Admin Dashboard
              </h1>
              <p className='text-gray-300'>
                Manage users, plans, and system settings
              </p>
            </div>
            <div className='flex space-x-2'>
              <button
                onClick={() => router.push('/dashboard/config')}
                className='px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition-colors'
              >
                ⚙️ Config Settings
              </button>
              <button
                onClick={handleLogout}
                className='px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors'
              >
                🚪 Logout
              </button>
              <button
                onClick={() => {
                  setLoading(true);
                  fetchUsers();
                }}
                className='px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors'
              >
                🔄 Refresh Data
              </button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mb-8'>
          <div className='bg-[#0f082b] bg-opacity-90 backdrop-blur-sm rounded-xl p-6 border border-gray-800'>
            <h3 className='text-gray-400 text-sm font-medium'>Total Users</h3>
            <p className='text-2xl font-bold text-white'>{users.length}</p>
          </div>
          <div className='bg-[#0f082b] bg-opacity-90 backdrop-blur-sm rounded-xl p-6 border border-gray-800'>
            <h3 className='text-gray-400 text-sm font-medium'>Monthly Users</h3>
            <p className='text-2xl font-bold text-purple-400'>
              {users.filter((u) => u?.plan?.type !== 'free').length}
            </p>
          </div>
          <div className='bg-[#0f082b] bg-opacity-90 backdrop-blur-sm rounded-xl p-6 border border-gray-800'>
            <h3 className='text-gray-400 text-sm font-medium'>Blocked Users</h3>
            <p className='text-2xl font-bold text-red-400'>
              {users.filter((u) => u.isBlocked).length}
            </p>
          </div>
          <div className='bg-[#0f082b] bg-opacity-90 backdrop-blur-sm rounded-xl p-6 border border-gray-800'>
            <h3 className='text-gray-400 text-sm font-medium'>Active Users</h3>
            <p className='text-2xl font-bold text-green-400'>
              {users.filter((u) => !u.isBlocked).length}
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className='bg-[#0f082b] bg-opacity-90 backdrop-blur-sm rounded-xl p-6 border border-gray-800 mb-6'>
          <div className='grid grid-cols-1 md:grid-cols-4 gap-4'>
            <div>
              <label className='block text-sm font-medium text-gray-300 mb-2'>
                Search
              </label>
              <input
                type='text'
                placeholder='Search by name or email...'
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className='w-full px-3 py-2 bg-[#312a52] bg-opacity-50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500'
              />
            </div>
            <div>
              <label className='block text-sm font-medium text-gray-300 mb-2'>
                Role
              </label>
              <select
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
                className='w-full px-3 py-2 bg-[#312a52] bg-opacity-50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500'
              >
                <option value='all'>All Roles</option>
                <option value='user'>User</option>
                <option value='admin'>Admin</option>
              </select>
            </div>
            <div>
              <label className='block text-sm font-medium text-gray-300 mb-2'>
                Plan
              </label>
              <select
                value={filterPlan}
                onChange={(e) => setFilterPlan(e.target.value)}
                className='w-full px-3 py-2 bg-[#312a52] bg-opacity-50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500'
              >
                <option value='all'>All Plans</option>
                <option value='free'>Free</option>
                <option value='monthly'>Monthly</option>
                <option value='yearly'>Yearly</option>
              </select>
            </div>
            <div>
              <label className='block text-sm font-medium text-gray-300 mb-2'>
                Status
              </label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className='w-full px-3 py-2 bg-[#312a52] bg-opacity-50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500'
              >
                <option value='all'>All Status</option>
                <option value='active'>Active</option>
                <option value='blocked'>Blocked</option>
              </select>
            </div>
          </div>
        </div>

        {/* Users Table */}
        <div className='bg-[#0f082b] bg-opacity-90 backdrop-blur-sm rounded-xl border border-gray-800 overflow-hidden'>
          <div className='overflow-x-auto'>
            <table className='w-full'>
              <thead className='bg-[#312a52] bg-opacity-50'>
                <tr>
                  <th className='px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider'>
                    User
                  </th>
                  <th className='px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider'>
                    Role
                  </th>
                  <th className='px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider'>
                    Plan
                  </th>
                  <th className='px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider'>
                    Coins
                  </th>
                  <th className='px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider'>
                    Status
                  </th>
                  <th className='px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider'>
                    Joined
                  </th>
                  <th className='px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider'>
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className='divide-y divide-gray-700'>
                {filteredUsers.map((user) => (
                  <tr
                    key={user._id}
                    className='hover:bg-[#312a52] bg-opacity-30'
                  >
                    <td className='px-6 py-4 whitespace-nowrap'>
                      <div className='flex items-center'>
                        <div className='flex-shrink-0 h-10 w-10'>
                          <div className='h-10 w-10 rounded-full bg-purple-600 flex items-center justify-center'>
                            <span className='text-white font-medium'>
                              {user.name.charAt(0).toUpperCase()}
                            </span>
                          </div>
                        </div>
                        <div className='ml-4'>
                          <div className='text-sm font-medium text-white'>
                            {user.name}
                          </div>
                          <div className='text-sm text-gray-400'>
                            {user.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className='px-6 py-4 whitespace-nowrap'>
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          user.role === 'admin'
                            ? 'bg-purple-100 text-purple-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className='px-6 py-4 whitespace-nowrap'>
                      <div className='flex items-center space-x-2'>
                        <select
                          value={user?.plan?.type}
                          onChange={(e) =>
                            handleUpdatePlan(user._id, e.target.value)
                          }
                          disabled={updatingPlan === user._id}
                          className={`px-2 py-1 text-sm bg-[#312a52] bg-opacity-50 border border-gray-600 rounded text-white focus:outline-none focus:ring-1 focus:ring-purple-500 ${
                            updatingPlan === user._id
                              ? 'opacity-50 cursor-not-allowed'
                              : ''
                          }`}
                        >
                          <option value='free'>Free</option>
                          <option value='monthly'>Monthly</option>
                          <option value='yearly'>Yearly</option>
                        </select>
                        {updatingPlan === user._id && (
                          <span className='text-xs text-yellow-400'>
                            Updating...
                          </span>
                        )}
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            user?.plan?.type === 'free'
                              ? 'bg-gray-100 text-gray-800'
                              : user?.plan?.type === 'monthly'
                              ? 'bg-purple-100 text-purple-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}
                        >
                          {user?.plan?.type === 'free'
                            ? 'No Expiry'
                            : user?.plan?.endDate
                            ? new Date(user.plan.endDate).toLocaleDateString()
                            : 'Active'}
                        </span>
                      </div>
                    </td>
                    <td className='px-6 py-4 whitespace-nowrap'>
                      {editingCoins === user._id ? (
                        <div className='flex items-center space-x-2'>
                          <input
                            type='number'
                            min='0'
                            value={tempCoins[user._id] || user.coins}
                            onChange={(e) => {
                              const newCoins = parseInt(e.target.value) || 0;
                              setTempCoins((prev) => ({
                                ...prev,
                                [user._id]: newCoins,
                              }));
                            }}
                            disabled={updatingCoins === user._id}
                            className='w-20 px-2 py-1 text-sm bg-[#312a52] bg-opacity-50 border border-gray-600 rounded text-white focus:outline-none focus:ring-1 focus:ring-purple-500'
                          />
                          <button
                            onClick={() => handleSaveCoins(user._id)}
                            disabled={updatingCoins === user._id}
                            className='px-2 py-1 text-xs bg-green-600 hover:bg-green-700 text-white rounded disabled:opacity-50'
                          >
                            {updatingCoins === user._id ? 'Saving...' : 'Save'}
                          </button>
                          <button
                            onClick={() => handleCancelEditCoins(user._id)}
                            disabled={updatingCoins === user._id}
                            className='px-2 py-1 text-xs bg-gray-600 hover:bg-gray-700 text-white rounded disabled:opacity-50'
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className='flex items-center space-x-2'>
                          <span className='text-sm text-white'>
                            {user.coins}
                          </span>
                          <button
                            onClick={() =>
                              handleStartEditCoins(user._id, user.coins)
                            }
                            className='px-2 py-1 text-xs bg-blue-600 hover:bg-blue-700 text-white rounded'
                          >
                            Edit
                          </button>
                        </div>
                      )}
                    </td>
                    <td className='px-6 py-4 whitespace-nowrap'>
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          user.isBlocked
                            ? 'bg-red-100 text-red-800'
                            : 'bg-green-100 text-green-800'
                        }`}
                      >
                        {user.isBlocked ? 'Blocked' : 'Active'}
                      </span>
                    </td>
                    <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-400'>
                      {new Date(user.createdAt).toLocaleDateString()}
                    </td>
                    <td className='px-6 py-4 whitespace-nowrap text-sm font-medium'>
                      <div className='flex space-x-2'>
                        <button
                          onClick={() =>
                            handleBlockUser(user._id, !user.isBlocked)
                          }
                          className={`px-3 py-1 text-xs rounded ${
                            user.isBlocked
                              ? 'bg-green-600 hover:bg-green-700 text-white'
                              : 'bg-red-600 hover:bg-red-700 text-white'
                          }`}
                        >
                          {user.isBlocked ? 'Unblock' : 'Block'}
                        </button>
                        <button
                          onClick={() => handleDeleteUser(user._id)}
                          className='px-3 py-1 text-xs bg-red-600 hover:bg-red-700 text-white rounded'
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

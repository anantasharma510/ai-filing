'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';

export default function AuthForm() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [gender, setGender] = useState('');
  const [interestedIn, setInterestedIn] = useState('');
  const [birthday, setBirthday] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    gender?: string;
    interestedIn?: string;
    birthday?: string;
    general?: string;
  }>({});
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  // Validation function
  const validateForm = () => {
    const newErrors: {
      name?: string;
      email?: string;
      password?: string;
      gender?: string;
      interestedIn?: string;
      birthday?: string;
    } = {};

    if (!isLogin) {
      if (!name) {
        newErrors.name = 'Name is required';
      } else if (name.length < 2) {
        newErrors.name = 'Name must be at least 2 characters';
      }

      if (!gender) {
        newErrors.gender = 'Gender is required';
      }

      if (!interestedIn) {
        newErrors.interestedIn = 'Interest is required';
      }

      if (!birthday) {
        newErrors.birthday = 'Birthday is required';
      }
    }

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }
    setIsLoading(true);
    setErrors({});

    try {
      if (isLogin) {
        // Login logic
        const result = await signIn('credentials', {
          email,
          password,
          redirect: false,
        });

        if (result?.error) {
          setErrors({
            general: 'Invalid email or password. Please try again.',
          });
        } else {
          // Check if user is admin and redirect accordingly
          const response = await fetch('/api/auth/me');
          if (response.ok) {
            const userData = await response.json();
            if (userData.role === 'admin') {
              router.push('/dashboard');
            } else {
              router.push('/');
            }
          } else {
            router.push('/');
          }
          router.refresh();
        }
      } else {
        // Register logic
        const response = await fetch('/api/auth/signup', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name,
            email,
            password,
            gender,
            interestedIn,
            birthday,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          setErrors({
            general: data.error || 'Registration failed. Please try again.',
          });
        } else {
          // Auto-login after successful registration
          const loginResult = await signIn('credentials', {
            email,
            password,
            redirect: false,
          });

          if (loginResult?.error) {
            setErrors({
              general:
                'Account created but login failed. Please try logging in.',
            });
          } else {
            // Check if user is admin and redirect accordingly
            const response = await fetch('/api/auth/me');
            if (response.ok) {
              const userData = await response.json();
              if (userData.role === 'admin') {
                router.push('/dashboard');
              } else {
                router.push('/');
              }
            } else {
              router.push('/');
            }
            router.refresh();
          }
        }
      }
    } catch (error) {
      setErrors({ general: 'Something went wrong. Please try again later.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    setIsGoogleLoading(true);
    setErrors({});
    try {
      await signIn('google', {
        callbackUrl: '/',
      });
    } catch (error) {
      console.error('Google auth error:', error);
      setErrors({ general: 'Google authentication failed. Please try again.' });
      setIsGoogleLoading(false);
    }
  };

  // Add a note about profile completion for Google users
  const showProfileNote = !isLogin;

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setErrors({});
    setName('');
    setEmail('');
    setPassword('');
    setGender('');
    setInterestedIn('');
    setBirthday('');
  };

  // Clear errors when user starts typing
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
    if (errors.name) {
      setErrors((prev) => ({ ...prev, name: undefined }));
    }
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (errors.email) {
      setErrors((prev) => ({ ...prev, email: undefined }));
    }
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    if (errors.password) {
      setErrors((prev) => ({ ...prev, password: undefined }));
    }
  };

  const handleGenderChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setGender(e.target.value);
    if (errors.gender) {
      setErrors((prev) => ({ ...prev, gender: undefined }));
    }
  };

  const handleInterestedInChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setInterestedIn(e.target.value);
    if (errors.interestedIn) {
      setErrors((prev) => ({ ...prev, interestedIn: undefined }));
    }
  };

  const handleBirthdayChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBirthday(e.target.value);
    if (errors.birthday) {
      setErrors((prev) => ({ ...prev, birthday: undefined }));
    }
  };

  return (
    <div className='min-h-screen bg-prprimary flex items-center justify-center p-4'>
      <div className='w-full max-w-md mx-auto'>
        {/* Modal Container */}
        <div className='relative bg-[#0f082b] bg-opacity-90 backdrop-blur-sm rounded-2xl p-4 sm:p-6 shadow-2xl border border-gray-800'>
          {/* Title */}
          <div className='text-center mb-6'>
            <h1 className='text-xl sm:text-2xl font-bold text-white'>
              {isLogin ? 'Log In' : 'Create Account'}
            </h1>
          </div>

          {/* General Error Message */}
          {errors.general && (
            <div className='mb-4 p-3 bg-red-500 bg-opacity-20 border border-red-500 rounded-lg'>
              <p className='text-red-400 text-sm text-center'>
                {errors.general}
              </p>
            </div>
          )}

          {/* Auth Form */}
          <form onSubmit={handleSubmit} className='space-y-4'>
            {/* Name Field (only for register) */}
            {!isLogin && (
              <div>
                <label
                  htmlFor='name'
                  className='block text-sm font-medium text-gray-300 mb-2'
                >
                  Name
                </label>
                <input
                  id='name'
                  type='text'
                  value={name}
                  onChange={handleNameChange}
                  placeholder='Enter your name'
                  className={`w-full px-3 py-2.5 bg-[#312a52] bg-opacity-50 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 ${
                    errors.name
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-gray-600 focus:ring-purple-500'
                  }`}
                  required
                  disabled={isLoading || isGoogleLoading}
                />
                {errors.name && (
                  <p className='mt-1 text-red-400 text-sm'>{errors.name}</p>
                )}
              </div>
            )}

            {/* Email Field */}
            <div>
              <label
                htmlFor='email'
                className='block text-sm font-medium text-gray-300 mb-2'
              >
                E-mail
              </label>
              <input
                id='email'
                type='email'
                value={email}
                onChange={handleEmailChange}
                placeholder='E-mail'
                className={`w-full px-3 py-2.5 bg-[#312a52] bg-opacity-50 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 ${
                  errors.email
                    ? 'border-red-500 focus:ring-red-500'
                    : 'border-gray-600 focus:ring-purple-500'
                }`}
                required
                disabled={isLoading || isGoogleLoading}
              />
              {errors.email && (
                <p className='mt-1 text-red-400 text-sm'>{errors.email}</p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label
                htmlFor='password'
                className='block text-sm font-medium text-gray-300 mb-2'
              >
                Password
              </label>
              <div className='relative'>
                <input
                  id='password'
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={handlePasswordChange}
                  placeholder='Min. 8 characters'
                  className={`w-full px-3 py-2.5 pr-12 bg-[#312a52] bg-opacity-50 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 ${
                    errors.password
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-gray-600 focus:ring-purple-500'
                  }`}
                  minLength={8}
                  required
                  disabled={isLoading || isGoogleLoading}
                />
                <button
                  type='button'
                  onClick={() => setShowPassword(!showPassword)}
                  className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors duration-200'
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  disabled={isLoading || isGoogleLoading}
                >
                  {showPassword ? (
                    <svg
                      width='20'
                      height='20'
                      viewBox='0 0 24 24'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth='2'
                    >
                      <path d='M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24' />
                      <path d='M1 1l22 22' />
                    </svg>
                  ) : (
                    <svg
                      width='20'
                      height='20'
                      viewBox='0 0 24 24'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth='2'
                    >
                      <path d='M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z' />
                      <circle cx='12' cy='12' r='3' />
                    </svg>
                  )}
                </button>
              </div>
              {errors.password && (
                <p className='mt-1 text-red-400 text-sm'>{errors.password}</p>
              )}
            </div>

            {/* Gender Field (only for register) */}
            {!isLogin && (
              <div>
                <label
                  htmlFor='gender'
                  className='block text-sm font-medium text-gray-300 mb-2'
                >
                  Gender
                </label>
                <select
                  id='gender'
                  value={gender}
                  onChange={handleGenderChange}
                  className={`w-full px-3 py-2.5 bg-[#312a52] bg-opacity-50 border rounded-lg text-white focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 ${
                    errors.gender
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-gray-600 focus:ring-purple-500'
                  }`}
                  required
                  disabled={isLoading || isGoogleLoading}
                >
                  <option value=''>Select gender</option>
                  <option value='male'>Male</option>
                  <option value='female'>Female</option>
                  <option value='nonbinary'>Non-binary</option>
                </select>
                {errors.gender && (
                  <p className='mt-1 text-red-400 text-sm'>{errors.gender}</p>
                )}
              </div>
            )}

            {/* Interested In Field (only for register) */}
            {!isLogin && (
              <div>
                <label
                  htmlFor='interestedIn'
                  className='block text-sm font-medium text-gray-300 mb-2'
                >
                  Interested In
                </label>
                <select
                  id='interestedIn'
                  value={interestedIn}
                  onChange={handleInterestedInChange}
                  className={`w-full px-3 py-2.5 bg-[#312a52] bg-opacity-50 border rounded-lg text-white focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 ${
                    errors.interestedIn
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-gray-600 focus:ring-purple-500'
                  }`}
                  required
                  disabled={isLoading || isGoogleLoading}
                >
                  <option value=''>Select interest</option>
                  <option value='male'>Male</option>
                  <option value='female'>Female</option>
                  <option value='both'>Both</option>
                </select>
                {errors.interestedIn && (
                  <p className='mt-1 text-red-400 text-sm'>
                    {errors.interestedIn}
                  </p>
                )}
              </div>
            )}

            {/* Birthday Field (only for register) */}
            {!isLogin && (
              <div>
                <label
                  htmlFor='birthday'
                  className='block text-sm font-medium text-gray-300 mb-2'
                >
                  Birthday
                </label>
                <input
                  id='birthday'
                  type='date'
                  value={birthday}
                  onChange={handleBirthdayChange}
                  className={`w-full px-3 py-2.5 bg-[#312a52] bg-opacity-50 border rounded-lg text-white focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 ${
                    errors.birthday
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-gray-600 focus:ring-purple-500'
                  }`}
                  required
                  disabled={isLoading || isGoogleLoading}
                />
                {errors.birthday && (
                  <p className='mt-1 text-red-400 text-sm'>{errors.birthday}</p>
                )}
              </div>
            )}

            {/* Submit Button */}
            <button
              type='submit'
              disabled={isLoading || isGoogleLoading}
              className='w-full py-2.5 px-4 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 text-white font-medium rounded-lg transition-all duration-200 transform hover:scale-[1.02] disabled:scale-100 disabled:cursor-not-allowed'
            >
              {isLoading ? (
                <div className='flex items-center justify-center'>
                  <div className='w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2'></div>
                  {isLogin ? 'Logging in...' : 'Creating account...'}
                </div>
              ) : isLogin ? (
                'Log In'
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          {/* Divider */}
          <div className='flex items-center my-4'>
            <div className='flex-1 border-t border-gray-600'></div>
            <span className='px-4 text-sm text-gray-400'>or</span>
            <div className='flex-1 border-t border-gray-600'></div>
          </div>

          {/* Google Auth Button */}
          <div className='space-y-2'>
            <button
              onClick={handleGoogleAuth}
              disabled={isLoading || isGoogleLoading}
              className='w-full py-2.5 px-4 bg-white hover:bg-gray-50 disabled:bg-gray-100 text-gray-800 font-medium rounded-lg transition-all duration-200 transform hover:scale-[1.02] disabled:scale-100 flex items-center justify-center space-x-3 border border-gray-200 disabled:cursor-not-allowed'
            >
              {isGoogleLoading ? (
                <div className='flex items-center justify-center'>
                  <div className='w-5 h-5 border-2 border-gray-600 border-t-transparent rounded-full animate-spin mr-2'></div>
                  Connecting...
                </div>
              ) : (
                <>
                  <svg width='20' height='20' viewBox='0 0 24 24'>
                    <path
                      fill='#4285F4'
                      d='M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z'
                    />
                    <path
                      fill='#34A853'
                      d='M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z'
                    />
                    <path
                      fill='#FBBC05'
                      d='M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z'
                    />
                    <path
                      fill='#EA4335'
                      d='M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z'
                    />
                  </svg>
                  <span>Continue with Google</span>
                </>
              )}
            </button>
          </div>

          {/* Toggle Mode Link */}
          <div className='text-center mt-4'>
            <span className='text-gray-400 text-sm'>
              {isLogin
                ? "Don't have an account? "
                : 'Already have an account? '}
              <button
                onClick={toggleMode}
                className='text-purple-400 hover:text-purple-300 font-medium transition-colors duration-200'
                disabled={isLoading || isGoogleLoading}
              >
                {isLogin ? 'Register' : 'Login here'}
              </button>
            </span>
          </div>

          {/* Note for Google users */}
          {showProfileNote && (
            <div className='mt-4 p-3 bg-blue-500 bg-opacity-20 border border-blue-500 rounded-lg'>
              <p className='text-blue-300 text-sm text-center'>
                💡 Tip: You can also sign up with Google and complete your
                profile later!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

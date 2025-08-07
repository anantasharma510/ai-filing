export default function PublicPage() {
  return (
    <div className='min-h-screen bg-prprimary flex items-center justify-center'>
      <div className='text-center'>
        <h1 className='text-4xl font-bold text-white mb-4'>Public Page</h1>
        <p className='text-gray-300 mb-6'>
          This page is accessible without authentication
        </p>
        <a
          href='/auth/login'
          className='inline-block bg-purple-600 hover:bg-purple-700 text-white font-medium px-6 py-3 rounded-lg transition-colors'
        >
          Go to Login
        </a>
      </div>
    </div>
  );
}

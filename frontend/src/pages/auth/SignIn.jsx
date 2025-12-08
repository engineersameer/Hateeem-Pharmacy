import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';
import FormInput from '../../components/forms/FormInput';
import { signin } from '../../services/authService';

function SignIn() {
  const { isDarkMode } = useTheme();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ phone: '', password: '' });
  const [errors, setErrors] = useState({});
  const [apiMessage, setApiMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const phoneRegex = /^\+?[\d\s-]{10,}$/;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.phone) newErrors.phone = 'Phone number is required';
    else if (!phoneRegex.test(formData.phone)) newErrors.phone = 'Invalid phone number';
    if (!formData.password) newErrors.password = 'Password is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiMessage('');
    if (!validate()) return;

    setIsLoading(true);
    try {
      const response = await signin(formData);
      console.log('✅ Signin success:', response);
      setApiMessage('Sign in successful! Redirecting...');

      const user = JSON.parse(localStorage.getItem('user'));
      const userRole = user?.role;

      // Redirect based on role
      const redirectPath = userRole === 'admin' ? '/admin/home' : userRole === 'customer' ? '/customer' : '/';
      setTimeout(() => navigate(redirectPath), 800);
    } catch (error) {
      console.error('❌ Signin error:', error);
      setApiMessage(error.message || 'Sign in failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden ${
      isDarkMode 
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white' 
        : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 text-gray-900'
    }`}>
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className={`absolute top-20 right-20 w-72 h-72 rounded-full blur-3xl opacity-20 ${isDarkMode ? 'bg-primary-500' : 'bg-primary-400'}`}></div>
        <div className={`absolute bottom-20 left-20 w-72 h-72 rounded-full blur-3xl opacity-20 ${isDarkMode ? 'bg-accent-500' : 'bg-accent-400'}`}></div>
      </div>

      {/* Back Button */}
      <Link
        to="/"
        className={`fixed top-6 left-6 z-50 p-3 flex items-center space-x-2 rounded-xl backdrop-blur-md transition-all duration-200 group border ${
          isDarkMode 
            ? 'text-gray-300 hover:text-white bg-gray-800/50 border-gray-700 hover:border-primary-500/50' 
            : 'text-gray-700 hover:text-gray-900 bg-white/80 border-gray-200 hover:border-primary-300 shadow-lg'
        }`}
      >
        <svg 
          className="w-5 h-5 transform transition-transform group-hover:-translate-x-1" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        <span className="text-sm font-medium">Back</span>
      </Link>

      <div className="max-w-md w-full relative z-10">
        <div className={`rounded-3xl backdrop-blur-xl border p-8 sm:p-10 transition-all duration-300 transform hover:scale-[1.02] shadow-2xl ${
          isDarkMode 
            ? 'bg-gradient-to-br from-gray-800/90 to-gray-900/90 border-gray-700/50 shadow-gray-900/50' 
            : 'bg-white/90 border-gray-200/50 shadow-xl'
        }`}>
          {/* Header */}
          <div className="space-y-4 text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 shadow-lg shadow-primary-500/50 mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <h2 className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              Welcome Back
            </h2>
            <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Don't have an account?{' '}
              <Link to="/signup" className="font-semibold text-primary-600 hover:text-primary-700 transition-colors">
                Sign up
              </Link>
            </p>
          </div>

          {apiMessage && (
            <div className={`mb-6 p-4 rounded-xl text-sm text-center ${
              apiMessage.includes('successful') 
                ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' 
                : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
            }`}>
              {apiMessage}
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <FormInput 
              label="Phone Number" 
              type="tel" 
              name="phone" 
              value={formData.phone} 
              onChange={handleChange} 
              error={errors.phone} 
              required 
              placeholder="e.g. +92 300 1234567" 
            />
            <FormInput 
              label="Password" 
              type="password" 
              name="password" 
              value={formData.password} 
              onChange={handleChange} 
              error={errors.password} 
              required 
              placeholder="Enter your password" 
              showPasswordToggle 
            />
            <button 
              type="submit" 
              disabled={isLoading} 
              className={`w-full flex justify-center items-center py-4 px-4 rounded-xl text-base font-semibold text-white bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 shadow-lg shadow-primary-500/50 hover:shadow-xl hover:shadow-primary-500/60 transform hover:scale-[1.02] transition-all duration-300 ${
                isLoading ? 'opacity-75 cursor-not-allowed' : ''
              }`}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
                  </svg>
                  Signing in…
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default SignIn; 
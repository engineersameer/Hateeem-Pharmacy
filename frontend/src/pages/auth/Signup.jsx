import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';
import FormInput from '../../components/forms/FormInput';
import FormSelect from '../../components/forms/FormSelect';
import { signup } from '../../services/authService';

// Helper arrays
const AGE_OPTIONS = Array.from({ length: 83 }, (_, i) => ({
  value: String(18 + i),
  label: String(18 + i)
}));

const CITY_OPTIONS = [
  { value: 'lahore', label: 'Lahore' },
  { value: 'karachi', label: 'Karachi' },
  { value: 'islamabad', label: 'Islamabad' },
  { value: 'rawalpindi', label: 'Rawalpindi' },
  { value: 'faisalabad', label: 'Faisalabad' },
  { value: 'multan', label: 'Multan' },
  { value: 'peshawar', label: 'Peshawar' },
  { value: 'quetta', label: 'Quetta' },
];

function Signup() {
  const { isDarkMode } = useTheme();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'male',
    phone: '',
    address: '',
    city: '',
    password: '',
  });

  const [errors, setErrors] = useState({});
  const [apiMessage, setApiMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);

  // Regex for phone validation
  const phoneRegex = /^\+?[\d\s-]{10,}$/;

  const calculateStrength = (pwd) => {
    let score = 0;
    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[a-z]/.test(pwd)) score++;
    if (/\d/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;
    setPasswordStrength(score);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear field-specific error
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));

    if (name === 'password') calculateStrength(value);
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.age) newErrors.age = 'Age is required';
    if (!formData.phone) newErrors.phone = 'Phone number is required';
    else if (!phoneRegex.test(formData.phone)) newErrors.phone = 'Invalid phone number';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city) newErrors.city = 'City is required';

    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiMessage('');

    if (!validate()) return;

    setIsLoading(true);
    try {
      const response = await signup(formData);
      console.log('✅ Signup success:', response);
      setApiMessage('Registration successful! Redirecting to Sign In...');
      setTimeout(() => navigate('/signin'), 2000);
    } catch (error) {
      console.error('❌ Signup error:', error);
      setApiMessage(error.message || 'Registration failed. Please try again.');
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
            </div>
            <h2 className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              Create Account
            </h2>
            <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Already have an account?{' '}
              <Link to="/signin" className="font-semibold text-primary-600 hover:text-primary-700 transition-colors">
                Sign in
              </Link>
            </p>
          </div>

          {/* API / Validation message */}
          {apiMessage && (
            <div className={`mb-6 p-4 rounded-xl text-sm text-center ${
              apiMessage.includes('successful') 
                ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' 
                : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
            }`}>
              {apiMessage}
            </div>
          )}

          {/* Form */}
          <form className="space-y-5" onSubmit={handleSubmit}>
          <FormInput label="Name" name="name" value={formData.name} onChange={handleChange} error={errors.name} required placeholder="Full Name" />

          <FormSelect label="Age" name="age" value={formData.age} onChange={handleChange} options={AGE_OPTIONS} error={errors.age} required placeholder="Select Age" />

          {/* Gender */}
          <div>
            <label className={`block text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Gender</label>
            <div className="mt-2 flex gap-6">
              {['male', 'female'].map((g) => (
                <label key={g} className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="gender" value={g} checked={formData.gender === g} onChange={handleChange} className="text-primary-600" />
                  <span className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>{g.charAt(0).toUpperCase() + g.slice(1)}</span>
                </label>
              ))}
            </div>
          </div>

          <FormInput label="Phone Number" type="tel" name="phone" value={formData.phone} onChange={handleChange} error={errors.phone} required placeholder="e.g. +92 300 1234567" />

          {/* Address */}
          <div>
            <label className={`block text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Address<span className="text-red-500 ml-1">*</span></label>
            <textarea name="address" rows="3" value={formData.address} onChange={handleChange} className={`mt-1 block w-full px-3 py-2 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-offset-2 ${isDarkMode ? 'bg-gray-800 border-gray-600 text-white focus:border-primary-500 focus:ring-primary-500' : 'bg-white border-gray-300 text-gray-900 focus:border-primary-500 focus:ring-primary-500'} ${errors.address ? 'border-red-500' : ''}`} placeholder="Enter your address" />
            {errors.address && <p className="mt-1 text-sm text-red-600">{errors.address}</p>}
          </div>

          <FormSelect label="City" name="city" value={formData.city} onChange={handleChange} options={CITY_OPTIONS} error={errors.city} required placeholder="Select City" />

          {/* Password */}
          <div className="space-y-2">
            <FormInput label="Password" type="password" name="password" value={formData.password} onChange={handleChange} error={errors.password} required placeholder="Create a strong password" showPasswordToggle />
            {/* Strength bar */}
            <div className="h-2 w-full bg-gray-200 dark:bg-gray-700 rounded">
              <div className={`${passwordStrength <= 1 ? 'bg-red-500' : passwordStrength === 2 ? 'bg-yellow-500' : passwordStrength === 3 ? 'bg-blue-500' : 'bg-green-500'} h-full rounded transition-all duration-300`} style={{ width: `${(passwordStrength / 5) * 100}%` }} />
            </div>
          </div>

          {/* Submit */}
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
                Signing up…
              </>
            ) : (
              'Create Account'
            )}
          </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Signup; 
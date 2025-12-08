import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { placeOrder } from '../../services/orderService';
import FormInput from '../../components/forms/FormInput';
import { useTheme } from '../../contexts/ThemeContext';
import { getCurrentUser } from '../../services/authService';

function Home() {
  const { isDarkMode } = useTheme();
  const navigate = useNavigate();
  const currentUser = getCurrentUser();

  const [form, setForm] = useState({
    receiverName: '',
    phone: '',
    address: '',
  });

  const [useSavedAddress, setUseSavedAddress] = useState(false);
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Prefill address if checkbox toggled
  useEffect(() => {
    if (useSavedAddress && currentUser?.address) {
      setForm(prev => ({ ...prev, address: currentUser.address }));
    }
  }, [useSavedAddress, currentUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const validate = () => {
    const newErrors = {};

    if (!form.receiverName.trim()) newErrors.receiverName = 'Receiver name is required';

    if (!form.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else {
      const phonePattern = /^\+?[0-9]{7,15}$/; // basic intl phone pattern
      if (!phonePattern.test(form.phone.trim())) newErrors.phone = 'Invalid phone number format';
    }

    if (!form.address.trim()) newErrors.address = 'Address is required';

    if (!file) newErrors.file = 'Prescription file is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('receiverName', form.receiverName);
      formData.append('phone', form.phone);
      formData.append('address', form.address);
      formData.append('userId', currentUser?._id);
      formData.append('prescription', file);

      const res = await placeOrder(formData);
      setSuccessMsg(res.message || 'Order placed successfully and is pending review!');
      setForm({ receiverName: '', phone: '', address: '' });
      setFile(null);
      setUseSavedAddress(false);

      // Optionally navigate or refresh orders
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (error) {
      setErrors({ apiError: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`max-w-3xl mx-auto p-6 mt-24 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
      <div className="mb-8">
        <div className="inline-block mb-4 px-4 py-2 rounded-full backdrop-blur-md bg-primary-100/50 dark:bg-primary-900/20 border border-primary-200/50 dark:border-primary-700/50">
          <span className="text-sm font-semibold text-primary-700 dark:text-primary-300">New Order</span>
        </div>
        <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
          Order Medicine
        </h1>
        <p className={`text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          Upload your prescription and we'll deliver it to your doorstep
        </p>
      </div>
      
      {successMsg && (
        <div className="mb-6 p-5 rounded-2xl bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 border border-green-200 dark:border-green-700 text-green-800 dark:text-green-200 shadow-lg">
          <div className="flex items-center space-x-3">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-semibold">{successMsg}</span>
          </div>
        </div>
      )}
      {errors.apiError && (
        <div className="mb-6 p-5 rounded-2xl bg-gradient-to-r from-red-100 to-rose-100 dark:from-red-900/30 dark:to-rose-900/30 border border-red-200 dark:border-red-700 text-red-800 dark:text-red-200 shadow-lg">
          <div className="flex items-center space-x-3">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-semibold">{errors.apiError}</span>
          </div>
        </div>
      )}
      
      <div className={`rounded-3xl backdrop-blur-xl border p-8 shadow-2xl ${
        isDarkMode 
          ? 'bg-gradient-to-br from-gray-800/90 to-gray-900/90 border-gray-700/50' 
          : 'bg-white/90 border-gray-200/50'
      }`}>
        <form onSubmit={handleSubmit} className="space-y-6">
        <FormInput
          label="Receiver Name"
          name="receiverName"
          value={form.receiverName}
          onChange={handleChange}
          required
          error={errors.receiverName}
        />

        <FormInput
          label="Phone Number"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          required
          placeholder="e.g. +15551234567"
          error={errors.phone}
        />

        {/* Address */}
        <div>
          <label className="block text-sm font-medium mb-1">Address <span className="text-red-500">*</span></label>
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            rows={3}
            className={`w-full px-4 py-3 rounded-lg border-2 transition-all dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 ${
              errors.address ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 dark:border-gray-600 focus:border-primary-500 focus:ring-primary-500'
            }`}
          />
          {errors.address && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.address}</p>}
        </div>

        {/* Use saved address checkbox */}
        {currentUser?.address && (
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="savedAddress"
              checked={useSavedAddress}
              onChange={() => setUseSavedAddress(!useSavedAddress)}
              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
            />
            <label htmlFor="savedAddress" className="text-sm">Use my saved login address</label>
          </div>
        )}

        {/* File upload */}
        <div>
          <label className="block text-sm font-semibold mb-3">
            Upload Prescription (PDF or Image) <span className="text-red-500">*</span>
          </label>
          <div className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 ${
            errors.file 
              ? 'border-red-500 bg-red-50/50 dark:bg-red-900/10' 
              : 'border-gray-300 dark:border-gray-600 hover:border-primary-400 dark:hover:border-primary-500 bg-gray-50/50 dark:bg-gray-800/30'
          }`}>
            <input
              type="file"
              accept=".jpg,.jpeg,.png,.pdf"
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              id="file-upload"
            />
            <div className="space-y-3">
              <div className="mx-auto w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              <div>
                <p className={`text-sm font-semibold ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                  Click to upload or drag and drop
                </p>
                <p className={`text-xs mt-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  PDF, PNG, JPG up to 10MB
                </p>
              </div>
              {file && (
                <p className="text-sm text-primary-600 dark:text-primary-400 font-medium">
                  Selected: {file.name}
                </p>
              )}
            </div>
          </div>
          {errors.file && <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.file}</p>}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full py-4 rounded-xl text-white font-semibold text-base transition-all duration-300 shadow-lg transform hover:scale-[1.02] ${
            isSubmitting 
              ? 'bg-primary-400 cursor-not-allowed' 
              : 'bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 shadow-primary-500/50 hover:shadow-xl hover:shadow-primary-500/60'
          }`}
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
              </svg>
              Submitting...
            </span>
          ) : (
            'Submit Order'
          )}
        </button>
      </form>
      </div>
    </div>
  );
}

export default Home; 
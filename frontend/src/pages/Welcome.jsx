import { useTheme } from '../contexts/ThemeContext';
import { Link } from 'react-router-dom';

// Icons for features
const features = [
  {
    title: 'Online Prescriptions',
    description: 'Upload and manage your prescriptions digitally for quick refills',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    title: 'Medicine Delivery',
    description: 'Get your medications delivered right to your doorstep',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: '24/7 Support',
    description: 'Access professional healthcare support anytime, anywhere',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Health Records',
    description: 'Securely store and access your medical history',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
];

function Welcome() {
  const { isDarkMode } = useTheme();

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white' : 'bg-gradient-to-br from-blue-50 via-white to-indigo-50 text-gray-900'}`}>
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className={`absolute -top-40 -right-40 w-80 h-80 rounded-full blur-3xl opacity-20 ${isDarkMode ? 'bg-primary-500' : 'bg-primary-400'}`}></div>
          <div className={`absolute -bottom-40 -left-40 w-80 h-80 rounded-full blur-3xl opacity-20 ${isDarkMode ? 'bg-accent-500' : 'bg-accent-400'}`}></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="relative z-10 pb-8 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
            <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
              <div className="sm:text-center lg:text-left">
                <div className="inline-block mb-4 px-4 py-2 rounded-full backdrop-blur-md bg-white/10 dark:bg-gray-800/30 border border-primary-200/50 dark:border-primary-700/50">
                  <span className="text-sm font-semibold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                    🚀 Fast & Reliable Medicine Delivery
                  </span>
                </div>
                <h1 className="text-5xl tracking-tight font-extrabold sm:text-6xl md:text-7xl lg:text-8xl">
                  <span className={`block ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Welcome to</span>
                  <span className="block bg-gradient-to-r from-primary-600 via-primary-500 to-accent-600 bg-clip-text text-transparent animate-pulse">
                    MedExpress
                  </span>
                </h1>
                <p className={`mt-6 text-lg sm:text-xl sm:max-w-xl sm:mx-auto md:text-2xl lg:mx-0 leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Your trusted online pharmacy for all your healthcare needs. We provide quality medicines, professional service, and convenient delivery right to your doorstep.
                </p>
                <div className="mt-8 sm:mt-10 sm:flex sm:justify-center lg:justify-start gap-4">
                  <Link
                    to="/login"
                    className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-xl text-white bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 shadow-lg shadow-primary-500/50 hover:shadow-xl hover:shadow-primary-500/60 transform hover:scale-105 transition-all duration-300 md:py-5 md:text-lg md:px-12"
                  >
                    <span className="relative z-10">Get Started</span>
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary-400 to-accent-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"></div>
                  </Link>
                  <Link
                    to="/about"
                    className={`inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-xl border-2 backdrop-blur-sm transition-all duration-300 transform hover:scale-105 md:py-5 md:text-lg md:px-12 ${
                      isDarkMode 
                        ? 'bg-gray-800/50 text-gray-200 border-gray-700 hover:bg-gray-700/50 hover:border-gray-600' 
                        : 'bg-white/80 text-primary-700 border-primary-300 hover:bg-white hover:border-primary-400 shadow-lg'
                    }`}
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className={`py-20 relative ${isDarkMode ? 'bg-gray-900/50' : 'bg-white/50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center mb-16">
            <div className="inline-block mb-4 px-4 py-2 rounded-full backdrop-blur-md bg-primary-100/50 dark:bg-primary-900/20 border border-primary-200/50 dark:border-primary-700/50">
              <span className="text-sm font-semibold text-primary-700 dark:text-primary-300">Why Choose Us</span>
            </div>
            <h2 className={`mt-4 text-4xl leading-8 font-extrabold tracking-tight ${isDarkMode ? 'text-white' : 'text-gray-900'} sm:text-5xl`}>
              A better way to manage your health
            </h2>
            <p className={`mt-6 max-w-2xl text-xl ${isDarkMode ? 'text-gray-300' : 'text-gray-600'} lg:mx-auto`}>
              Everything you need to take care of your health, all in one place.
            </p>
          </div>

          <div className="mt-12">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, index) => (
                <div 
                  key={feature.title} 
                  className={`group relative p-8 rounded-2xl backdrop-blur-sm border transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 ${
                    isDarkMode 
                      ? 'bg-gradient-to-br from-gray-800/80 to-gray-900/80 border-gray-700 hover:border-primary-500/50 shadow-xl shadow-gray-900/50' 
                      : 'bg-white/80 border-gray-200 hover:border-primary-300 shadow-xl shadow-gray-200/50 hover:shadow-primary-200/50'
                  }`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`absolute top-6 left-6 flex items-center justify-center h-14 w-14 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 text-white shadow-lg shadow-primary-500/50 group-hover:scale-110 transition-transform duration-300`}>
                    <div className="transform group-hover:rotate-12 transition-transform duration-300">
                      {feature.icon}
                    </div>
                  </div>
                  <div className="mt-20">
                    <h3 className="text-xl font-bold mb-3 bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                      {feature.title}
                    </h3>
                    <p className={`text-base leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      {feature.description}
                    </p>
                  </div>
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-500/0 to-accent-500/0 group-hover:from-primary-500/10 group-hover:to-accent-500/10 transition-all duration-300 pointer-events-none`}></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className={`relative py-20 overflow-hidden ${isDarkMode ? 'bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900' : 'bg-gradient-to-r from-primary-600 via-primary-500 to-accent-600'}`}>
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-20"></div>
        </div>
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8 lg:flex lg:items-center lg:justify-between relative z-10">
          <div className="flex-1">
            <h2 className={`text-4xl font-extrabold tracking-tight ${isDarkMode ? 'text-white' : 'text-white'} sm:text-5xl`}>
              <span className="block">Ready to get started?</span>
              <span className="block mt-2 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
                Create an account today.
              </span>
            </h2>
            <p className={`mt-4 text-lg ${isDarkMode ? 'text-gray-300' : 'text-blue-100'}`}>
              Join thousands of satisfied customers who trust MedExpress for their healthcare needs.
            </p>
          </div>
          <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0">
            <Link
              to="/signup"
              className="group inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-xl text-primary-700 bg-white hover:bg-gray-50 shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              <span>Sign up now</span>
              <svg className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Welcome; 
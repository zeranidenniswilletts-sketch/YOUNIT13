
import React, { useState } from 'react';

interface LoginPageProps {
  onLogin: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      onLogin();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-[#0e0e11] flex flex-col items-center justify-center z-[100] p-6 typewriter-text">
      <div className="w-full max-w-md bg-white rounded-3xl p-10 shadow-2xl animate-materialize">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center mb-6 shadow-xl">
            <i className="fas fa-microchip text-white text-3xl"></i>
          </div>
          <h1 className="text-3xl font-black text-black tracking-tighter mb-2">YOUNIT13</h1>
          <p className="text-gray-500 text-sm">Visionary Intelligence Protocol</p>
        </div>

        <button 
          onClick={handleLogin}
          disabled={loading}
          className="w-full flex items-center justify-center gap-4 py-4 px-6 border-2 border-gray-100 rounded-2xl text-gray-700 font-bold hover:bg-gray-50 hover:border-gray-300 transition-all visionary-hover"
        >
          {loading ? (
            <i className="fas fa-spinner animate-spin"></i>
          ) : (
            <>
              <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" className="w-6 h-6" alt="Google" />
              Sign in with Visionary Account
            </>
          )}
        </button>

        <div className="mt-8 text-center text-[10px] text-gray-400 uppercase tracking-widest font-bold">
          SECURE ENCRYPTED ACCESS ONLY
        </div>
      </div>
      
      <p className="mt-10 text-gray-600 text-[10px] uppercase tracking-[0.5em] font-black">
        POWERED BY ZERANI DENNIS WILLETTS . 13 YEAR OLD VISIONARY
      </p>
    </div>
  );
};

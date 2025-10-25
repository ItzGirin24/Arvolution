'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

const EyeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const EyeSlashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.243 4.243L6.228 6.228" />
  </svg>
);

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [focused, setFocused] = useState({ username: false, password: false });
  
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      if (res.ok) {
        router.push('/admin');
      } else {
        const data = await res.json();
        setError(data.message || 'Login gagal. Periksa kembali username dan password.');
      }
    } catch (err) {
      setError('Tidak dapat terhubung ke server. Coba lagi nanti.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0b2e1a] via-[#0e2417] to-[#124426] flex flex-col justify-center items-center py-12 px-4 relative overflow-hidden">
      
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="absolute top-20 left-10 w-96 h-96 bg-lime-400/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl animate-float-delayed" />
      
      {/* Login Card */}
      <div className="bg-gradient-to-br from-white/95 to-gray-50/95 backdrop-blur-xl shadow-2xl rounded-3xl max-w-md w-full p-8 md:p-12 border border-lime-400/20 relative z-10 animate-fadeInUp">
        
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-lime-400 to-amber-400 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300" />
            <div className="relative bg-white p-3 rounded-2xl shadow-lg">
              <Image src="/Logo Arvo 25.26.png" alt="Arvolution Logo" width={80} height={80} />
            </div>
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-green-700 to-green-900 bg-clip-text text-transparent mb-2">
            Selamat Datang Kembali
          </h1>
          <p className="text-gray-600">
            Login untuk melanjutkan ke akun Anda
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-lime-400 to-amber-400 mx-auto rounded-full mt-4" />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Username Field */}
          <div className="relative">
            <input
              type="text"
              id="username"
              className="block w-full px-4 pt-6 pb-3 bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-gray-300 rounded-xl text-gray-800 focus:outline-none focus:border-lime-500 focus:ring-4 focus:ring-lime-500/20 transition-all duration-300 peer"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onFocus={() => setFocused({ ...focused, username: true })}
              onBlur={() => setFocused({ ...focused, username: false })}
              placeholder=" "
              required
              data-testid="input-username"
            />
            <label
              htmlFor="username"
              className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                focused.username || username
                  ? 'top-2 text-xs text-lime-600 font-semibold'
                  : 'top-5 text-base text-gray-500'
              }`}
            >
              Username atau Email
            </label>
          </div>

          {/* Password Field */}
          <div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                className="block w-full px-4 pt-6 pb-3 pr-12 bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-gray-300 rounded-xl text-gray-800 focus:outline-none focus:border-lime-500 focus:ring-4 focus:ring-lime-500/20 transition-all duration-300 peer"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setFocused({ ...focused, password: true })}
                onBlur={() => setFocused({ ...focused, password: false })}
                placeholder=" "
                required
                data-testid="input-password"
              />
              <label
                htmlFor="password"
                className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                  focused.password || password
                    ? 'top-2 text-xs text-lime-600 font-semibold'
                    : 'top-5 text-base text-gray-500'
                }`}
              >
                Password
              </label>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-500 hover:text-lime-600 transition-colors duration-300"
                aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
                data-testid="toggle-password"
              >
                {showPassword ? <EyeSlashIcon /> : <EyeIcon />}
              </button>
            </div>
            
            <div className="flex justify-end mt-2">
              <Link
                href="/forgot-password"
                className="text-sm font-medium text-green-600 hover:text-green-700 transition-colors"
              >
                Lupa Password?
              </Link>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border-2 border-red-500 rounded-xl p-4 flex items-start gap-3 animate-fadeInUp" data-testid="error-message">
              <div className="text-red-500 text-xl">❌</div>
              <p className="text-red-700 font-medium flex-1">
                {error}
              </p>
            </div>
          )}

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="group w-full bg-gradient-to-r from-lime-500 to-green-600 hover:from-lime-400 hover:to-green-500 text-white font-bold text-lg py-4 px-6 rounded-xl shadow-2xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-lime-500/50 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] hover:-translate-y-1 flex items-center justify-center gap-3"
              disabled={isLoading}
              data-testid="submit-button"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Memproses...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Register Link */}
        <div className="text-center mt-8 pt-6 border-t border-gray-300">
          <p className="text-gray-600">
            Belum punya akun?{' '}
            <Link href="/register" className="font-bold text-green-600 hover:text-green-700 transition-colors underline">
              Daftar di sini
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
};

export default LoginPage;
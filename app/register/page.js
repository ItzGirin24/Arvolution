'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../../lib/firebase';
import lombaList from '../../data/lombas.json';

const RegisterPageContent = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const preselectedLomba = searchParams.get('lomba');

  const [user, setUser] = useState(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [competition, setCompetition] = useState(preselectedLomba ? [preselectedLomba] : []);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  const [focused, setFocused] = useState({
    name: false,
    phone: false,
    address: false,
  });

  const [dropdownOpen, setDropdownOpen] = useState(false);

  const [validationErrors, setValidationErrors] = useState({});

  useEffect(() => {
    if (preselectedLomba && !competition.includes(preselectedLomba)) {
      setCompetition([preselectedLomba]);
    }
  }, [preselectedLomba]);

  const validateField = (field, value) => {
    switch (field) {
      case 'name':
        return value.length < 3 ? 'Nama minimal 3 karakter' : '';
      case 'phone':
        return value.length < 10 ? 'Nomor telepon minimal 10 digit' : '';
      case 'address':
        return value.length < 10 ? 'Alamat minimal 10 karakter' : '';
      default:
        return '';
    }
  };

  const handleFieldBlur = (field, value) => {
    const error = validateField(field, value);
    setValidationErrors(prev => ({ ...prev, [field]: error }));
  };

  const handleGoogleSignIn = async () => {
    try {
      setIsLoading(true);
      setError('');
      const result = await signInWithPopup(auth, googleProvider);
      setUser(result.user);
    } catch (err) {
      setError('Gagal login dengan Google: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      setError('Silakan login dengan Google terlebih dahulu');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email: user.email,
          phone,
          address,
          competitions: competition,
          googleId: user.uid
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Terjadi kesalahan saat pendaftaran.');
      }

      setSuccess(true);

      // Reset after 3 seconds and redirect
      setTimeout(() => {
        router.push('/');
      }, 3000);

    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const steps = [
    { number: 1, title: 'Login Google', icon: '🔐' },
    { number: 2, title: 'Data Diri', icon: '👤' },
    { number: 3, title: 'Pilih Lomba', icon: '🏆' },
    { number: 4, title: 'Konfirmasi', icon: '✓' },
  ];

  const getStepFromFields = () => {
    if (!user) return 1;
    if (!name || !phone || !address) return 2;
    if (!competition || competition.length === 0) return 3;
    return 4;
  };

  useEffect(() => {
    setCurrentStep(getStepFromFields());
  }, [user, name, phone, address, competition.length]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.dropdown-container')) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Success Modal
  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0b2e1a] via-[#0e2417] to-[#124426] flex items-center justify-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="absolute top-20 left-10 w-96 h-96 bg-lime-400/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl animate-float-delayed" />
        
        <div className="relative z-10 text-center animate-scale-in">
          <div className="bg-gradient-to-br from-white/95 to-gray-50/95 backdrop-blur-xl rounded-3xl p-12 md:p-16 shadow-2xl border border-lime-400/20 max-w-lg">
            {/* Success Animation */}
            <div className="mb-8">
              <div className="w-24 h-24 mx-auto bg-gradient-to-r from-lime-400 to-green-500 rounded-full flex items-center justify-center animate-bounce">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
            
            <h2 className="text-4xl font-extrabold bg-gradient-to-r from-green-700 to-green-900 bg-clip-text text-transparent mb-4">
              Pendaftaran Berhasil!
            </h2>
            <p className="text-gray-600 text-lg mb-6">
              Selamat! Anda telah terdaftar untuk <span className="font-bold text-green-600">{lombaList.find(l => l.slug === competition)?.title}</span>
            </p>
            <p className="text-gray-500 mb-8">
              Kami akan menghubungi Anda melalui email dan WhatsApp segera.
            </p>
            
            <div className="flex flex-col gap-4">
              <button
                onClick={() => router.push('/')}
                className="px-8 py-3 bg-gradient-to-r from-lime-500 to-green-600 hover:from-lime-400 hover:to-green-500 text-white font-bold rounded-xl transition-all duration-300 hover:scale-105"
              >
                Kembali ke Beranda
              </button>
              <button
                onClick={() => setSuccess(false)}
                className="px-8 py-3 bg-white/50 hover:bg-white/80 text-gray-700 font-semibold rounded-xl transition-all duration-300"
              >
                Daftar Lomba Lain
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0b2e1a] via-[#0e2417] to-[#124426] py-16 px-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="absolute top-20 left-10 w-96 h-96 bg-lime-400/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl animate-float-delayed" />
      
      <div className="container mx-auto max-w-4xl relative z-10">
        {/* Progress Steps */}
        <div className="mb-12 animate-fadeInUp">
          <div className="flex items-center justify-center gap-4 md:gap-8">
            {steps.map((step, idx) => (
              <div key={step.number} className="flex items-center">
                {/* Step Circle */}
                <div className="relative group">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-500 ${
                    currentStep >= step.number
                      ? 'bg-gradient-to-r from-lime-400 to-green-500 scale-110 shadow-lg shadow-lime-400/50'
                      : 'bg-white/20 backdrop-blur-sm border-2 border-white/30'
                  }`}>
                    {currentStep > step.number ? (
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <span className={`text-2xl transition-all duration-300 ${
                        currentStep >= step.number ? 'scale-110' : ''
                      }`}>
                        {step.icon}
                      </span>
                    )}
                  </div>
                  {/* Step Label */}
                  <div className={`absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-sm font-semibold transition-colors duration-300 ${
                    currentStep >= step.number ? 'text-lime-300' : 'text-gray-400'
                  }`}>
                    {step.title}
                  </div>
                </div>
                
                {/* Connector Line */}
                {idx < steps.length - 1 && (
                  <div className={`hidden md:block w-24 h-1 mx-4 rounded-full transition-all duration-500 ${
                    currentStep > step.number
                      ? 'bg-gradient-to-r from-lime-400 to-green-500'
                      : 'bg-white/20'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-gradient-to-br from-white/95 to-gray-50/95 backdrop-blur-xl shadow-2xl rounded-3xl p-8 md:p-12 border border-lime-400/20 animate-fadeInUp animation-delay-200">
          
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-block mb-4">
              <span className="px-6 py-2 bg-gradient-to-r from-lime-400 to-amber-400 text-green-900 font-bold rounded-full text-sm">
                🎉 Arvolution 2025
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-green-700 to-green-900 bg-clip-text text-transparent mb-3">
              Formulir Pendaftaran
            </h1>
            <p className="text-gray-600 text-lg">
              Lengkapi data diri Anda untuk bergabung dengan Arvolution
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-lime-400 to-amber-400 mx-auto rounded-full mt-4" />
          </div>
          
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Step 1: Google Sign In */}
            {!user ? (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <span className="text-2xl">🔐</span> Login dengan Google
                </h3>
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-300 rounded-xl p-6">
                  <p className="text-gray-700 mb-4">
                    Untuk melanjutkan pendaftaran, silakan login menggunakan akun Google Anda.
                  </p>
                  <button
                    type="button"
                    onClick={handleGoogleSignIn}
                    disabled={isLoading}
                    className="w-full bg-white border-2 border-gray-300 hover:border-blue-500 text-gray-700 font-semibold py-4 px-6 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-blue-400/20 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <svg className="w-6 h-6" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    {isLoading ? 'Menyambungkan...' : 'Login dengan Google'}
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* User Info Display */}
                <div className="bg-gradient-to-r from-green-50 to-lime-50 border-2 border-green-300 rounded-xl p-4 mb-6">
                  <div className="flex items-center gap-3">
                    <img
                      src={user.photoURL || '/default-avatar.png'}
                      alt="Profile"
                      className="w-12 h-12 rounded-full border-2 border-green-400"
                    />
                    <div>
                      <p className="font-semibold text-green-800">{user.displayName}</p>
                      <p className="text-sm text-green-600">{user.email}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setUser(null)}
                      className="ml-auto text-red-500 hover:text-red-700 text-sm underline"
                    >
                      Ganti Akun
                    </button>
                  </div>
                </div>

                {/* Step 2: Personal Info */}
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                    <span className="text-2xl">👤</span> Informasi Pribadi
                  </h3>
              
              {/* Name Field */}
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-lime-600 transition-colors z-10">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <input
                  type="text"
                  id="name"
                  className={`block w-full pl-12 pr-4 pt-6 pb-3 bg-gradient-to-br from-gray-50 to-gray-100 border-2 rounded-xl text-gray-800 focus:outline-none focus:border-lime-500 focus:ring-4 focus:ring-lime-500/20 transition-all duration-300 ${
                    validationErrors.name ? 'border-red-500' : 'border-gray-300'
                  }`}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (validationErrors.name) handleFieldBlur('name', e.target.value);
                  }}
                  onFocus={() => setFocused({ ...focused, name: true })}
                  onBlur={(e) => {
                    setFocused({ ...focused, name: false });
                    handleFieldBlur('name', e.target.value);
                  }}
                  placeholder=" "
                  required
                  data-testid="input-name"
                />
                <label
                  htmlFor="name"
                  className={`absolute left-12 transition-all duration-300 pointer-events-none ${
                    focused.name || name
                      ? 'top-2 text-xs text-lime-600 font-semibold'
                      : 'top-5 text-base text-gray-500'
                  }`}
                >
                  Nama Lengkap *
                </label>
                {validationErrors.name && (
                  <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                    <span>⚠️</span> {validationErrors.name}
                  </p>
                )}
              </div>



              {/* Phone Field */}
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-lime-600 transition-colors z-10">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <input
                  type="tel"
                  id="phone"
                  className={`block w-full pl-12 pr-4 pt-6 pb-3 bg-gradient-to-br from-gray-50 to-gray-100 border-2 rounded-xl text-gray-800 focus:outline-none focus:border-lime-500 focus:ring-4 focus:ring-lime-500/20 transition-all duration-300 ${
                    validationErrors.phone ? 'border-red-500' : 'border-gray-300'
                  }`}
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (validationErrors.phone) handleFieldBlur('phone', e.target.value);
                  }}
                  onFocus={() => setFocused({ ...focused, phone: true })}
                  onBlur={(e) => {
                    setFocused({ ...focused, phone: false });
                    handleFieldBlur('phone', e.target.value);
                  }}
                  placeholder=" "
                  required
                  data-testid="input-phone"
                />
                <label
                  htmlFor="phone"
                  className={`absolute left-12 transition-all duration-300 pointer-events-none ${
                    focused.phone || phone
                      ? 'top-2 text-xs text-lime-600 font-semibold'
                      : 'top-5 text-base text-gray-500'
                  }`}
                >
                  Nomor WhatsApp *
                </label>
                {validationErrors.phone && (
                  <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                    <span>⚠️</span> {validationErrors.phone}
                  </p>
                )}
                <p className="mt-2 text-sm text-gray-500 flex items-center gap-1">
                  <span>💡</span> Format: 081234567890
                </p>
              </div>
            </div>

                {/* Divider */}
                <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-8" />

                {/* Step 3: Competition Selection */}
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                    <span className="text-2xl">🏆</span> Pilih Lomba
                  </h3>

              <div className="relative group dropdown-container">
                <div className="absolute left-4 top-5 text-gray-400 group-focus-within:text-lime-600 transition-colors z-10">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <div
                  className="block w-full pl-12 pr-12 py-4 bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-gray-300 rounded-xl text-gray-800 focus:outline-none focus:border-lime-500 focus:ring-4 focus:ring-lime-500/20 transition-all duration-300 cursor-pointer font-medium hover:border-lime-400 hover:shadow-lg hover:shadow-lime-400/20"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                  <div className="flex items-center justify-between">
                    <span className={competition.length > 0 ? 'text-gray-800' : 'text-gray-500'}>
                      {competition.length > 0
                        ? `${competition.length} lomba dipilih`
                        : '-- Pilih Kategori Lomba --'
                      }
                    </span>
                    <svg
                      className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${dropdownOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                {dropdownOpen && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-gray-200 rounded-xl shadow-2xl z-20 max-h-60 overflow-y-auto">
                    {lombaList.map((comp, index) => {
                      const isSelected = competition.includes(comp.slug);
                      return (
                        <div
                          key={comp.slug}
                          className={`px-4 py-3 cursor-pointer transition-all duration-200 hover:bg-gradient-to-r hover:from-lime-50 hover:to-green-50 hover:shadow-md border-b border-gray-100 last:border-b-0 ${
                            isSelected ? 'bg-gradient-to-r from-lime-100 to-green-100 border-lime-400' : ''
                          }`}
                          onClick={() => {
                            if (isSelected) {
                              setCompetition(competition.filter(c => c !== comp.slug));
                            } else {
                              setCompetition([...competition, comp.slug]);
                            }
                          }}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                              isSelected
                                ? 'bg-gradient-to-r from-lime-400 to-green-500 text-white'
                                : 'bg-gray-100 text-gray-600'
                            }`}>
                              {isSelected ? (
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                </svg>
                              ) : (
                                index + 1
                              )}
                            </div>
                            <div className="flex-1">
                              <div className={`font-medium ${isSelected ? 'text-green-800' : 'text-gray-800'}`}>
                                {comp.title}
                              </div>
                              <div className="text-xs text-gray-500 mt-1">
                                {isSelected ? 'Klik untuk menghapus pilihan' : 'Klik untuk memilih kategori ini'}
                              </div>
                            </div>
                            {isSelected && (
                              <div className="text-lime-600">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500 group-hover:text-lime-600 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              {/* Competition Info */}
              {competition.length > 0 && (
                <div className="bg-gradient-to-r from-lime-50 to-green-50 border-2 border-lime-300 rounded-xl p-6 animate-fadeInUp shadow-lg">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-gradient-to-r from-lime-400 to-green-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-lg">🏆</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-green-800 mb-2">
                        Lomba Terpilih ({competition.length})
                      </h4>
                      <div className="space-y-2 mb-3">
                        {competition.map((compSlug, index) => {
                          const comp = lombaList.find(l => l.slug === compSlug);
                          return (
                            <div key={compSlug} className="flex items-center gap-2">
                              <span className="w-6 h-6 bg-gradient-to-r from-lime-400 to-green-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                                {index + 1}
                              </span>
                              <span className="text-green-700 font-medium">{comp?.title}</span>
                            </div>
                          );
                        })}
                      </div>
                      <p className="text-sm text-green-600">
                        Pastikan Anda telah membaca peraturan lomba sebelum mendaftar. Jika ada pertanyaan, hubungi panitia melalui WhatsApp.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

                {/* Divider */}
                <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-8" />

                {/* Step 4: Additional Info */}
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                    <span className="text-2xl">📍</span> Informasi Tambahan
                  </h3>
              
              <div className="relative group">
                <div className="absolute left-4 top-5 text-gray-400 group-focus-within:text-lime-600 transition-colors z-10">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <textarea
                  id="address"
                  rows="4"
                  className={`block w-full pl-12 pr-4 pt-6 pb-3 bg-gradient-to-br from-gray-50 to-gray-100 border-2 rounded-xl text-gray-800 focus:outline-none focus:border-lime-500 focus:ring-4 focus:ring-lime-500/20 transition-all duration-300 resize-none ${
                    validationErrors.address ? 'border-red-500' : 'border-gray-300'
                  }`}
                  value={address}
                  onChange={(e) => {
                    setAddress(e.target.value);
                    if (validationErrors.address) handleFieldBlur('address', e.target.value);
                  }}
                  onFocus={() => setFocused({ ...focused, address: true })}
                  onBlur={(e) => {
                    setFocused({ ...focused, address: false });
                    handleFieldBlur('address', e.target.value);
                  }}
                  placeholder=" "
                  required
                  maxLength={200}
                  data-testid="textarea-address"
                />
                <label
                  htmlFor="address"
                  className={`absolute left-12 transition-all duration-300 pointer-events-none ${
                    focused.address || address
                      ? 'top-2 text-xs text-lime-600 font-semibold'
                      : 'top-5 text-base text-gray-500'
                  }`}
                >
                  Alamat / Asal Sekolah *
                </label>
                <div className="flex justify-between items-center mt-2">
                  {validationErrors.address ? (
                    <p className="text-sm text-red-600 flex items-center gap-1">
                      <span>⚠️</span> {validationErrors.address}
                    </p>
                  ) : (
                    <p className="text-sm text-gray-500">
                      💡 Contoh: SMA Negeri 1 Jakarta
                    </p>
                  )}
                  <p className="text-sm text-gray-400">
                    {address.length}/200
                  </p>
                </div>
              </div>
            </div>
            
                {/* Error Message */}
                {error && (
                  <div className="bg-red-50 border-2 border-red-500 rounded-xl p-4 flex items-start gap-3 animate-fadeInUp" data-testid="error-message">
                    <div className="text-red-500 text-2xl">❌</div>
                    <p className="text-red-700 font-medium flex-1">
                      {error}
                    </p>
                  </div>
                )}

                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    className="group w-full bg-gradient-to-r from-lime-500 via-green-500 to-green-600 hover:from-lime-400 hover:via-green-400 hover:to-green-500 text-white font-bold text-lg py-5 px-6 rounded-xl shadow-2xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-lime-500/50 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] hover:-translate-y-1 flex items-center justify-center gap-3 relative overflow-hidden"
                    disabled={isLoading}
                    data-testid="submit-button"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
                    {isLoading ? (
                      <>
                        <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>Memproses Pendaftaran...</span>
                      </>
                    ) : (
                      <>
                        <span>Daftar Sekarang</span>
                        <svg className="w-6 h-6 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </>
                    )}
                  </button>
                </div>

                {/* Info Box */}
                <div className="bg-blue-50 border-2 border-blue-300 rounded-xl p-4">
                  <p className="text-sm text-blue-800 flex items-start gap-2">
                    <span className="text-lg">🔒</span>
                    <span>
                      Data Anda aman bersama kami. Kami tidak akan membagikan informasi pribadi Anda kepada pihak ketiga.
                    </span>
                  </p>
                </div>

              </>
            )}

          </form>

          {/* Login Link */}
          <div className="text-center mt-8 pt-6 border-t-2 border-gray-200">
            <p className="text-gray-600">
              Sudah punya akun?{' '}
              <Link href="/login" className="font-bold text-green-600 hover:text-green-700 transition-colors underline">
                Login di sini
              </Link>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

const RegisterPage = () => (
  <Suspense fallback={<div>Loading...</div>}>
    <RegisterPageContent />
  </Suspense>
);

export default RegisterPage;

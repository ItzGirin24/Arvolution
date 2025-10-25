'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import lombaList from '../../data/lombas.json';

const RegisterPageContent = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const preselectedLomba = searchParams.get('lomba');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [competition, setCompetition] = useState(preselectedLomba || '');

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  const [focused, setFocused] = useState({
    name: false,
    email: false,
    phone: false,
    address: false,
  });

  const [validationErrors, setValidationErrors] = useState({});

  useEffect(() => {
    if (preselectedLomba) {
      setCompetition(preselectedLomba);
    }
  }, [preselectedLomba]);

  const validateField = (field, value) => {
    switch (field) {
      case 'name':
        return value.length < 3 ? 'Nama minimal 3 karakter' : '';
      case 'email':
        return !/\S+@\S+\.\S+/.test(value) ? 'Email tidak valid' : '';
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, phone, address, competition }),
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
    { number: 1, title: 'Info Pribadi', icon: '👤' },
    { number: 2, title: 'Pilih Lomba', icon: '🏆' },
    { number: 3, title: 'Konfirmasi', icon: '✓' },
  ];

  const getStepFromFields = () => {
    if (!name || !email || !phone) return 1;
    if (!competition) return 2;
    return 3;
  };

  useEffect(() => {
    setCurrentStep(getStepFromFields());
  }, [name, email, phone, competition]);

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
            
            {/* Step 1: Personal Info */}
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

              {/* Email Field */}
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-lime-600 transition-colors z-10">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <input
                  type="email"
                  id="email"
                  className={`block w-full pl-12 pr-4 pt-6 pb-3 bg-gradient-to-br from-gray-50 to-gray-100 border-2 rounded-xl text-gray-800 focus:outline-none focus:border-lime-500 focus:ring-4 focus:ring-lime-500/20 transition-all duration-300 ${
                    validationErrors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (validationErrors.email) handleFieldBlur('email', e.target.value);
                  }}
                  onFocus={() => setFocused({ ...focused, email: true })}
                  onBlur={(e) => {
                    setFocused({ ...focused, email: false });
                    handleFieldBlur('email', e.target.value);
                  }}
                  placeholder=" "
                  required
                  data-testid="input-email"
                />
                <label
                  htmlFor="email"
                  className={`absolute left-12 transition-all duration-300 pointer-events-none ${
                    focused.email || email
                      ? 'top-2 text-xs text-lime-600 font-semibold'
                      : 'top-5 text-base text-gray-500'
                  }`}
                >
                  Alamat Email *
                </label>
                {validationErrors.email && (
                  <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                    <span>⚠️</span> {validationErrors.email}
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

            {/* Step 2: Competition Selection */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <span className="text-2xl">🏆</span> Pilih Lomba
              </h3>
              
              <div className="relative group">
                <div className="absolute left-4 top-5 text-gray-400 group-focus-within:text-lime-600 transition-colors z-10">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <select
                  id="competition"
                  className="block w-full pl-12 pr-12 py-4 bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-gray-300 rounded-xl text-gray-800 focus:outline-none focus:border-lime-500 focus:ring-4 focus:ring-lime-500/20 transition-all duration-300 appearance-none cursor-pointer font-medium"
                  value={competition}
                  onChange={(e) => setCompetition(e.target.value)}
                  required
                  data-testid="select-competition"
                >
                  <option value="" disabled>-- Pilih Kategori Lomba --</option>
                  {lombaList.map((comp) => (
                    <option key={comp.slug} value={comp.slug}>
                      {comp.title}
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              {/* Competition Info */}
              {competition && (
                <div className="bg-gradient-to-r from-lime-50 to-green-50 border-2 border-lime-300 rounded-xl p-4 animate-fadeInUp">
                  <p className="text-sm text-green-800 flex items-start gap-2">
                    <span className="text-lg">ℹ️</span>
                    <span>
                      Anda memilih: <strong>{lombaList.find(l => l.slug === competition)?.title}</strong>. 
                      Pastikan Anda telah membaca peraturan lomba sebelum mendaftar.
                    </span>
                  </p>
                </div>
              )}
            </div>

            {/* Divider */}
            <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-8" />

            {/* Step 3: Additional Info */}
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

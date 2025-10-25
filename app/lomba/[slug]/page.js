'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import lombaList from '../../../data/lombas.json';

const LombaPage = () => {
  const params = useParams();
  const lomba = lombaList.find((l) => l.slug === params.slug);

  if (!lomba) {
    return (
      <div className="min-h-screen bg-[#0b2e1a] flex items-center justify-center">
        <div className="text-center animate-fadeInUp">
          <div className="text-6xl mb-4">❌</div>
          <h1 className="text-3xl font-bold text-lime-300 mb-4">Lomba tidak ditemukan</h1>
          <Link href="/" className="text-amber-300 hover:text-amber-200 underline">
            Kembali ke Home
          </Link>
        </div>
      </div>
    );
  }

  const { title, description, heroImage, slug } = lomba;

  const features = [
    { icon: "🎯", title: "Kompetitif", desc: "Saingan yang sehat dan sportif" },
    { icon: "🏆", title: "Hadiah Menarik", desc: "Raih hadiah dan penghargaan" },
    { icon: "🤝", title: "Networking", desc: "Bertemu peserta dari berbagai daerah" },
    { icon: "📜", title: "Sertifikat", desc: "Sertifikat resmi untuk semua peserta" },
  ];

  return (
    <main className="bg-[#0b2e1a] text-stone-100">
      {/* Hero Section */}
      <section className="relative w-full h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 scale-110">
          <Image
            src={heroImage || "/DSC08424.jpg"}
            alt={title}
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-[#0b2e1a]" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />
        
        {/* Floating Shapes */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-lime-400/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl animate-float-delayed" />
        
        <div className="relative z-10 text-center px-6 animate-fadeInUp">
          <div className="inline-block mb-6">
            <span className="px-6 py-2 bg-lime-400/20 backdrop-blur-sm border border-lime-400/30 rounded-full text-lime-300 text-sm font-semibold">
              🏆 Arvolution 2025
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold mb-4">
            <span className="bg-gradient-to-r from-lime-300 via-amber-300 to-lime-400 bg-clip-text text-transparent drop-shadow-2xl">
              {title}
            </span>
          </h1>
          
          <div className="w-24 h-1 bg-gradient-to-r from-lime-400 to-amber-400 mx-auto rounded-full mt-6" />
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-[#0b2e1a] to-[#0e2417] relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        
        <div className="max-w-5xl mx-auto relative z-10">
          {/* Description Card */}
          <div className="bg-gradient-to-br from-[#133b23]/80 to-[#0e2417]/80 backdrop-blur-xl border border-lime-400/20 rounded-3xl p-8 md:p-12 shadow-2xl mb-16 animate-fadeInUp">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="bg-gradient-to-r from-lime-300 to-amber-300 bg-clip-text text-transparent">
                Tentang Lomba
              </span>
            </h2>
            <p className="text-lg md:text-xl text-gray-200 leading-relaxed">
              {description}
            </p>
          </div>

          {/* Features Grid */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-center mb-12 animate-fadeInUp">
              <span className="bg-gradient-to-r from-lime-300 to-amber-300 bg-clip-text text-transparent">
                Kenapa Ikut Lomba Ini?
              </span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, i) => (
                <div
                  key={i}
                  className="group bg-gradient-to-br from-[#133b23]/60 to-[#0e2417]/60 backdrop-blur-lg border border-lime-400/20 rounded-2xl p-6 text-center hover:border-lime-400/40 transition-all duration-500 hover:scale-105 hover:-translate-y-2 animate-fadeInUp"
                  style={{ animationDelay: `${i * 100}ms` }}
                  data-testid={`feature-card-${i}`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-lime-400/0 to-lime-400/0 group-hover:from-lime-400/10 group-hover:to-amber-400/10 rounded-2xl transition-all duration-500" />
                  
                  <div className="relative z-10">
                    <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                      {feature.icon}
                    </div>
                    <h4 className="text-xl font-bold text-lime-300 mb-2 group-hover:text-amber-300 transition-colors duration-300">
                      {feature.title}
                    </h4>
                    <p className="text-gray-300 text-sm">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0b2e1a] via-[#124426] to-[#0e2417]" />
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        
        {/* Floating Orbs */}
        <div className="absolute top-10 left-10 w-64 h-64 bg-lime-400/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl animate-float-delayed" />
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="max-w-3xl mx-auto animate-fadeInUp">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
              <span className="bg-gradient-to-r from-lime-300 to-amber-300 bg-clip-text text-transparent">
                Tertarik untuk Bergabung?
              </span>
            </h2>
            
            <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed">
              Tunjukkan bakat dan semangatmu di ajang Arvolution 2025!
              Jangan lewatkan kesempatan emas ini untuk berprestasi dan berkarya.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href={`/register?lomba=${slug}`}>
                <button
                  className="group px-10 py-5 bg-gradient-to-r from-lime-400 to-lime-500 hover:from-lime-300 hover:to-lime-400 text-green-900 font-bold text-lg rounded-xl shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-1 flex items-center justify-center gap-3"
                  data-testid="register-button"
                >
                  <span>Daftar Sekarang</span>
                  <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              </Link>
              
              <Link href="/">
                <button
                  className="px-10 py-5 bg-white/10 hover:bg-white/20 backdrop-blur-sm border-2 border-white/30 hover:border-white/50 text-white font-bold text-lg rounded-xl transition-all duration-300 hover:scale-105"
                  data-testid="back-button"
                >
                  Lihat Lomba Lain
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default LombaPage;
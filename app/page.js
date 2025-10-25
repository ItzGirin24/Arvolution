"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import lombaList from "../data/lombas.json";

export default function Home() {
  const router = useRouter();
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState({});
  const [stats, setStats] = useState([
    { label: "Peserta", value: "500+", icon: "👥" },
    { label: "Lomba", value: lombaList.length, icon: "🏆" },
    { label: "Hadiah", value: "50Jt+", icon: "💰" },
    { label: "Partner", value: "20+", icon: "🤝" },
  ]);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Load stats from JSON file (for admin management)
  useEffect(() => {
    fetch('/data/stats.json')
      .then(res => res.json())
      .then(data => {
        setStats(data);
      })
      .catch(err => console.log('Using default stats'));
  }, []);

  return (
    <main className="bg-[#0b2e1a] text-stone-100 overflow-hidden">
      {/* ===== HERO SECTION ===== */}
      <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
        {/* Parallax Background */}
        <div 
          className="absolute inset-0 scale-110"
          style={{ transform: `translateY(${scrollY * 0.5}px)` }}
        >
          <Image
            src="/DSC08424.jpg"
            alt="Arvolution"
            fill
            className="object-cover opacity-70"
            priority
          />
        </div>
        
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b2e1a]/60 via-transparent to-[#0b2e1a]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b2e1a]/80 via-transparent to-[#0b2e1a]/80" />
        
        {/* Floating Shapes */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-lime-400/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl animate-float-delayed" />
        
        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 animate-fadeInUp">
          <h1 className="text-6xl md:text-8xl font-extrabold mb-6 animate-slideUp">
            <span className="bg-gradient-to-r from-lime-300 via-amber-300 to-lime-400 bg-clip-text text-transparent drop-shadow-2xl">
              Arvolution
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-amber-200 mb-8 max-w-2xl mx-auto leading-relaxed animate-slideUp animation-delay-200">
            Mencari asa untuk perubahan yang bermakna
          </p>
          
          <p className="text-base md:text-lg text-gray-300 mb-10 max-w-3xl mx-auto animate-slideUp animation-delay-300">
            Padukan semangat olahraga, seni, dan nilai islami dalam satu wadah penuh inovasi
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slideUp animation-delay-400">
            <button
              onClick={() => router.push("/register")}
              className="group px-8 py-4 bg-gradient-to-r from-lime-400 to-lime-500 hover:from-lime-300 hover:to-lime-400 text-green-900 font-bold rounded-xl shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-1 flex items-center justify-center gap-2"
              data-testid="hero-register-button"
            >
              <span>Daftar Sekarang</span>
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
            
            <button
              onClick={() => document.getElementById('lomba-section').scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105"
              data-testid="explore-competitions-button"
            >
              Jelajahi Lomba
            </button>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-lime-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* ===== STATISTICS SECTION ===== */}
      <section className="py-20 bg-gradient-to-b from-[#0b2e1a] to-[#0e2417] relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="group relative bg-gradient-to-br from-[#133b23]/60 to-[#0e2417]/60 backdrop-blur-lg border border-lime-400/20 rounded-2xl p-6 md:p-8 text-center hover:border-lime-400/40 transition-all duration-500 hover:scale-105 hover:-translate-y-2 animate-fadeInUp"
                style={{ animationDelay: `${i * 100}ms` }}
                data-testid={`stat-card-${i}`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-lime-400/0 to-lime-400/0 group-hover:from-lime-400/10 group-hover:to-amber-400/10 rounded-2xl transition-all duration-500" />
                
                <div className="relative z-10">
                  <div className="text-4xl md:text-5xl mb-3 transform group-hover:scale-110 transition-transform duration-300">
                    {stat.icon}
                  </div>
                  <div className="text-3xl md:text-4xl font-extrabold text-lime-300 mb-2 group-hover:text-amber-300 transition-colors duration-300">
                    {stat.value}
                  </div>
                  <div className="text-sm md:text-base text-gray-300 font-medium">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PENJELASAN ===== */}
      <section className="py-20 px-6 bg-[#133b23]/40 backdrop-blur-md relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-400/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-lime-400/5 rounded-full blur-3xl" />
        
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-12 animate-fadeInUp">
            <h2 className="text-5xl md:text-6xl font-extrabold mb-6">
              <span className="bg-gradient-to-r from-lime-300 via-amber-300 to-lime-400 bg-clip-text text-transparent">
                Tentang Arvolution
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-lime-400 to-amber-400 mx-auto rounded-full" />
          </div>
          
          <div className="bg-gradient-to-br from-[#0e2417]/80 to-[#133b23]/80 backdrop-blur-xl border border-lime-400/20 rounded-3xl p-8 md:p-12 shadow-2xl animate-fadeInUp animation-delay-200">
            <p className="text-lg md:text-xl text-gray-200 leading-relaxed text-center">
              <strong className="text-lime-300">Arvolution</strong> adalah ajang inovasi dan semangat muda
              yang memadukan kegiatan <span className="text-amber-300 font-semibold">olahraga</span>, 
              <span className="text-amber-300 font-semibold"> seni</span>, serta 
              <span className="text-amber-300 font-semibold"> nilai-nilai islami</span> dalam satu wadah. 
              Melalui berbagai lomba menarik, kami ingin menghadirkan pengalaman penuh semangat, 
              kebersamaan, dan inspirasi untuk semua peserta.
            </p>
          </div>
        </div>
      </section>

      {/* ===== DAFTAR LOMBA ===== */}
      <section id="lomba-section" className="py-24 bg-gradient-to-b from-[#0b2e1a] via-[#124426] to-[#0e2417] relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16 animate-fadeInUp">
            <h2 className="text-5xl md:text-6xl font-extrabold mb-6">
              <span className="bg-gradient-to-r from-lime-300 via-amber-300 to-lime-400 bg-clip-text text-transparent">
                Daftar Lomba
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Pilih kategori lomba yang sesuai dengan passion dan bakatmu
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-lime-400 to-amber-400 mx-auto rounded-full mt-6" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {lombaList.map((item, i) => (
              <div
                key={i}
                onClick={() => router.push(`/lomba/${item.slug}`)}
                className="group relative overflow-hidden rounded-3xl shadow-2xl hover:shadow-lime-400/20 transition-all duration-500 cursor-pointer animate-fadeInUp transform hover:scale-105 hover:-translate-y-2"
                style={{ animationDelay: `${i * 100}ms` }}
                data-testid={`competition-card-${item.slug}`}
              >
                {/* Image Container */}
                <div className="relative h-80 w-full overflow-hidden">
                  <Image
                    src={item.heroImage || "/DSC08424.jpg"}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-125 group-hover:rotate-2"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    unoptimized
                  />
                  
                  {/* Gradient Overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent group-hover:from-black/90 transition-all duration-500" />
                  
                  {/* Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-t from-lime-400/0 to-lime-400/0 group-hover:from-lime-400/20 group-hover:to-transparent transition-all duration-500" />
                </div>

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 z-10">
                  <div className="transform transition-transform duration-300 group-hover:-translate-y-2">
                    <h3 className="text-2xl md:text-3xl font-bold text-lime-300 drop-shadow-lg mb-3 group-hover:text-amber-300 transition-colors duration-300">
                      {item.title}
                    </h3>
                    
                    <p className="text-gray-200 text-sm md:text-base mb-4 line-clamp-3 opacity-90 group-hover:opacity-100 transition-opacity duration-300">
                      {item.description}
                    </p>
                    
                    <div className="flex items-center text-lime-400 font-semibold group-hover:text-amber-300 transition-colors duration-300">
                      <span className="mr-2">Selengkapnya</span>
                      <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Animated Border */}
                <div className="absolute inset-0 rounded-3xl border-2 border-lime-300/0 group-hover:border-lime-400/50 transition-all duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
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
                Siap Jadi Bagian dari Arvolution 2025?
              </span>
            </h2>
            
            <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed">
              Bergabunglah dalam semangat inovasi, olahraga, dan nilai islami!
              Tunjukkan potensi terbaikmu dan raih kesempatan emas ini.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => router.push("/register")}
                className="group px-10 py-5 bg-gradient-to-r from-lime-400 to-lime-500 hover:from-lime-300 hover:to-lime-400 text-green-900 font-bold text-lg rounded-xl shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-1 flex items-center justify-center gap-3"
                data-testid="cta-register-button"
              >
                <span>Daftar Sekarang</span>
                <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
              
              <button
                onClick={() => router.push("/contact")}
                className="px-10 py-5 bg-white/10 hover:bg-white/20 backdrop-blur-sm border-2 border-white/30 hover:border-white/50 text-white font-bold text-lg rounded-xl transition-all duration-300 hover:scale-105"
                data-testid="contact-button"
              >
                Hubungi Kami
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
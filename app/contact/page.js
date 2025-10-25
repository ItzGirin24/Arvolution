const WhatsappIcon = () => (
  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M19.05 4.91A9.816 9.816 0 0012.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.69-1.05-5.14-2.91-7.01zm-7.01 15.26c-1.5 0-2.96-.4-4.22-1.13l-.3-.18-3.12.82.83-3.04-.2-.31a8.264 8.264 0 01-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.23.86 5.82 2.45s2.45 3.63 2.45 5.82c0 4.54-3.7 8.24-8.24 8.24zm4.52-6.13c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.15.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.84-.86 2.05 0 1.21.88 2.37 1 2.53.12.17 1.75 2.67 4.23 3.74 1.4.6 2.05.78 2.75.66.7-.12 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.07-.11-.23-.17-.48-.29z" />
  </svg>
);

const EmailIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const InstagramIcon = () => (
  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.148 3.227-1.667 4.771-4.919 4.919-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.07-1.646-.07-4.85s.012-3.584.07-4.85c.148-3.227 1.667-4.771 4.919-4.919 1.266-.058 1.646-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.059 1.689.073 4.948.073s3.667-.014 4.947-.072c4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.948-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.791-4-4s1.791-4 4-4 4 1.791 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.44-.645 1.44-1.44s-.645-1.44-1.44-1.44z" />
  </svg>
);

const TiktokIcon = () => (
  <img src="/tiktok-logo.png" alt="TikTok" className="w-6 h-6" />
);

const ContactPage = () => {
  const contacts = [
    {
      name: "WhatsApp",
      value: "0857-0188-3951",
      href: "https://wa.me/6285701883951",
      icon: <WhatsappIcon />,
      color: "from-green-500 to-green-600",
    },
    {
      name: "Email",
      value: "arvolution.arwestro@gmail.com",
      href: "mailto:arvolution.arwestro@gmail.com",
      icon: <EmailIcon />,
      color: "from-blue-500 to-blue-600",
    },
    {
      name: "Instagram",
      value: "@arvolution.official",
      href: "https://instagram.com/arvolution.official",
      icon: <InstagramIcon />,
      color: "from-pink-500 to-purple-600",
    },
    {
      name: "Instagram OSIS",
      value: "@osisarwestro",
      href: "https://www.instagram.com/osisarwestro/",
      icon: <InstagramIcon />,
      color: "from-pink-500 to-purple-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0b2e1a] via-[#0e2417] to-[#124426] flex items-center justify-center px-6 py-20 relative overflow-hidden">
      
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="absolute top-20 left-10 w-96 h-96 bg-lime-400/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl animate-float-delayed" />
      
      <div className="max-w-4xl w-full relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16 animate-fadeInUp">
          <div className="inline-block mb-6">
            <span className="px-6 py-2 bg-lime-400/20 backdrop-blur-sm border border-lime-400/30 rounded-full text-lime-300 text-sm font-semibold">
              📞 Hubungi Kami
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
            <span className="bg-gradient-to-r from-lime-300 via-amber-300 to-lime-400 bg-clip-text text-transparent">
              Mari Terhubung
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Punya pertanyaan, ide, atau ingin bekerja sama? Kami siap mendengar dari Anda.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-lime-400 to-amber-400 mx-auto rounded-full mt-6" />
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {contacts.map((contact, i) => (
            <a
              key={contact.name}
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-lime-400/20 hover:border-lime-400/40 rounded-2xl p-8 transition-all duration-500 hover:scale-105 hover:-translate-y-2 animate-fadeInUp overflow-hidden"
              style={{ animationDelay: `${i * 100}ms` }}
              data-testid={`contact-card-${contact.name.toLowerCase()}`}
            >
              {/* Background Gradient on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-lime-400/0 to-amber-400/0 group-hover:from-lime-400/10 group-hover:to-amber-400/10 transition-all duration-500" />
              
              {/* Content */}
              <div className="relative z-10 flex items-start gap-6">
                {/* Icon */}
                <div className={`flex-shrink-0 w-16 h-16 bg-gradient-to-br ${contact.color} rounded-2xl flex items-center justify-center text-white shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 ${contact.name === 'WhatsApp' ? 'flex-col justify-center' : ''}`}>
                  {contact.name === 'WhatsApp' ? (
                    <div className="flex flex-col items-center justify-center h-full">
                      <div className="mb-0.5">{contact.icon}</div>
                      <span className="text-xs font-bold leading-none">WA</span>
                    </div>
                  ) : (
                    contact.icon
                  )}
                </div>
                
                {/* Text */}
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-lime-300 mb-2 group-hover:text-amber-300 transition-colors duration-300">
                    {contact.name}
                  </h3>
                  <p className="text-gray-300 text-lg mb-3">
                    {contact.value}
                  </p>
                  <div className="flex items-center text-amber-300 font-semibold group-hover:text-lime-300 transition-colors duration-300">
                    <span className="mr-2">Hubungi Sekarang</span>
                    <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Additional Info Card */}
        <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-lime-400/20 rounded-2xl p-8 md:p-10 text-center animate-fadeInUp animation-delay-400">
          <div className="text-5xl mb-4">📍</div>
          <h3 className="text-2xl font-bold text-lime-300 mb-3">
            Lokasi & Jam Operasional
          </h3>
          <p className="text-gray-300 mb-2">
            Kami melayani pertanyaan Anda setiap hari
          </p>
          <p className="text-amber-300 font-semibold text-lg">
            Senin - Minggu: 08:00 - 21:00 WIB
          </p>
        </div>


      </div>
    </div>
  );
};

export default ContactPage;
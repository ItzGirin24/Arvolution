const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: "Instagram",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.148 3.227-1.667 4.771-4.919 4.919-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.07-1.646-.07-4.85s.012-3.584.07-4.85c.148-3.227 1.667-4.771 4.919-4.919 1.266-.058 1.646-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.059 1.689.073 4.948.073s3.667-.014 4.947-.072c4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.948-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.791-4-4s1.791-4 4-4 4 1.791 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.44-.645 1.44-1.44s-.645-1.44-1.44-1.44z" />
        </svg>
      ),
      url: "https://instagram.com/arvolution.id",
    },
    {
      name: "TikTok",
      icon: (
        <img
          src="/tiktok-logo.png"
          alt="TikTok"
          className="w-5 h-5 object-contain"
        />
      ),
      url: "https://tiktok.com/@arvolution.id",
    },
    {
      name: "WhatsApp",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19.05 4.91A9.816 9.816 0 0012.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.69-1.05-5.14-2.91-7.01zm-7.01 15.26c-1.5 0-2.96-.4-4.22-1.13l-.3-.18-3.12.82.83-3.04-.2-.31a8.264 8.264 0 01-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.23.86 5.82 2.45s2.45 3.63 2.45 5.82c0 4.54-3.7 8.24-8.24 8.24zm4.52-6.13c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.15.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.84-.86 2.05 0 1.21.88 2.37 1 2.53.12.17 1.75 2.67 4.23 3.74 1.4.6 2.05.78 2.75.66.7-.12 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.07-.11-.23-.17-.48-.29z" />
        </svg>
      ),
      url: "https://wa.me/628773210000",
    },
  ];

  const quickLinks = [
    { name: "Home", url: "/" },
    { name: "Lomba", url: "/#lomba-section" },
    { name: "Daftar", url: "/register" },
    { name: "Contact", url: "/contact" },
  ];

  return (
    <footer className="bg-gradient-to-br from-stone-900 via-green-950 to-stone-900 text-stone-100 border-t border-lime-400/20">
      <div className="container mx-auto px-6 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
          {/* Brand Section */}
          <div className="space-y-4 animate-fadeInUp">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-lime-400 to-amber-400 rounded-lg flex items-center justify-center shadow-lg overflow-hidden">
                <img
                  src="/Logo Arvo 25.26.png"
                  alt="Arvolution Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-lime-300 to-amber-300 bg-clip-text text-transparent">
                Arvolution
              </h3>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Mencari asa untuk perubahan yang bermakna
            </p>
          </div>

          {/* Quick Links */}
          <div className="animate-fadeInUp animation-delay-100">
            <h4 className="text-lg font-bold text-lime-300 mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <a
                    href={link.url}
                    className="text-gray-400 hover:text-lime-300 transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-lime-400 group-hover:w-4 transition-all duration-300" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media */}
          <div className="animate-fadeInUp animation-delay-200">
            <h4 className="text-lg font-bold text-lime-300 mb-4">Follow Us</h4>
            <div className="flex gap-4">
              {socialLinks.map((social, i) => (
                <a
                  key={i}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gradient-to-br from-lime-400/20 to-amber-400/20 hover:from-lime-400/30 hover:to-amber-400/30 border border-lime-400/30 hover:border-lime-400/50 rounded-lg flex items-center justify-center text-lime-300 hover:text-amber-300 transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                  aria-label={social.name}
                  data-testid={`social-link-${social.name.toLowerCase()}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-lime-400/30 to-transparent mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-4 text-gray-400 text-sm">
          <p className="text-center">
            &copy; {currentYear} <span className="text-lime-300 font-semibold">Arvolution</span>. All rights reserved.
          </p>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-lime-400/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-amber-400/5 rounded-full blur-3xl -z-10" />
    </footer>
  );
};

export default Footer;
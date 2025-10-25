import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Arvolution",
  description: "Ajang inovasi, olahraga, dan nilai islami untuk generasi muda.",
  icons: {
    icon: "/Logo Arvo 25.26.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased
          bg-gradient-to-b from-stone-900 via-emerald-950 to-stone-950
          text-stone-100 selection:bg-amber-300/60 selection:text-stone-900`}
        suppressHydrationWarning={true}
      >
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

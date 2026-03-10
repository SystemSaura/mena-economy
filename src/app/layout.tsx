import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "اقتصاد الشرق",
  description: "تحليلات اقتصادية معمّقة من الشرق الأوسط والعالم",
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

function Logo({ size = 28 }: { size?: number }) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-full border-[2px] border-gray-900 bg-white select-none"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.34,
        fontFamily: "'Georgia', 'Times New Roman', serif",
        fontWeight: 700,
        letterSpacing: "-0.02em",
        lineHeight: 1,
        color: "#111",
      }}
    >
      H.B
    </span>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased text-gray-900">
        {/* Header */}
        <header className="border-b border-gray-100 sticky top-0 z-50 header-blur">
          <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5 font-bold text-lg tracking-tight text-gray-900 hover:text-amber-800 transition-colors">
              <Logo size={32} />
              <span>اقتصاد الشرق</span>
            </Link>
            <nav className="hidden md:flex items-center gap-7 text-[13px] font-medium text-gray-500">
              <Link href="/about" className="hover:text-gray-900 transition-colors">عن الكاتب</Link>
            </nav>
          </div>
        </header>

        <main className="min-h-screen">{children}</main>

        {/* Footer */}
        <footer className="border-t border-gray-100 mt-20">
          <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="flex items-center gap-2 font-semibold text-sm text-gray-900">
              <Logo size={22} />
              اقتصاد الشرق
            </p>
            <p className="text-xs text-gray-400">
              © {new Date().getFullYear()} جميع الحقوق محفوظة · بقلم حسام بعكة
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}

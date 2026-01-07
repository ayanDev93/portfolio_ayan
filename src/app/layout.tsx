import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppCTA from "./components/WhatsAppCTA";
import PageTransition from "./components/PageTransition";
import "./globals.css";

export const metadata = {
  title: "Ayan Guha | React, Mobile & Game Developer",
  description:
    "React Web Developer, React Native Mobile App Developer, Unity Game Developer, Tech Consultant",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col app-bg relative overflow-x-hidden">
        {/* Ambient glow overlay */}
        <div className="pointer-events-none fixed inset-0 z-0">
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-indigo-500/20 rounded-full blur-[180px] aurora" />

          <div className="absolute top-[40%] -left-60 w-[600px] h-[600px] bg-purple-500/20 rounded-full blur-[160px]" />
          <div className="absolute bottom-0 -right-60 w-[600px] h-[600px] bg-cyan-500/20 rounded-full blur-[160px]" />
        </div>

        <Navbar />
        <main className="flex-grow relative z-10">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <WhatsAppCTA />
      </body>
    </html>
  );
}

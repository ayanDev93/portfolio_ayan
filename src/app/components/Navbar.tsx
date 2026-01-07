import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur bg-black/40 border-b border-white/10 px-8 py-4 flex gap-6">
      <Link href="/">Home</Link>
      <Link href="/work">Projects</Link>
      <Link href="/services">Services</Link>
      <Link href="/games">Games</Link>
      <Link href="/blog">Blog</Link>
      <Link href="/contact">Contact</Link>
    </nav>
  );
}

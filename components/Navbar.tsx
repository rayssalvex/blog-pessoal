import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md px-6 py-4 flex gap-7 font-medium items-center z-50">
    <h2 className="px-6 flex-1">BLOG DA RAY🌙</h2>
    <Link href="/" className="hover:text-purple-600 transition">
      🏠 Home
    </Link>
      <Link href="/post" className="hover:text-purple-600 transition">
      📝 Posts
      </Link>
      <Link href="/about" className="hover:text-purple-600 transition">
        ℹ️ Sobre Mim
      </Link>
    </nav>
  );
}

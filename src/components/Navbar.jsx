import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/70 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="text-2xl font-black text-red-500">
          AnimeKaillou
        </Link>

        <nav className="flex items-center gap-6 text-sm text-zinc-300">
          <Link to="/">Accueil</Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;

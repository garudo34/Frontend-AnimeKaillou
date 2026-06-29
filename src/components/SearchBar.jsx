import { Search } from "lucide-react";

function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full max-w-xl">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />

      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Rechercher un anime..."
        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-12 pr-4 py-4 outline-none focus:border-red-500"
      />
    </div>
  );
}

export default SearchBar;

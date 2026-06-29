import { Link } from "react-router-dom";

export default function AnimeCard({ anime }) {
  return (
    <Link to={`/anime/${anime.slug}`} className="group block">
      <div className="overflow-hidden rounded-2xl bg-zinc-900 transition-transform duration-300 group-hover:scale-105">
        <div className="aspect-[2/3] w-full bg-zinc-800">
          <img
            src={`http://localhost:3000${anime.image}`}
            alt={anime.title}
            className="h-full w-full object-cover group-hover:brightness-110 transition-all duration-300"
            loading="lazy"
          />
        </div>

        <div className="p-3">
          <h2 className="line-clamp-2 text-sm font-semibold text-white">
            {anime.title}
          </h2>

          <p className="mt-1 text-xs text-zinc-400">{anime.year}</p>
        </div>
      </div>
    </Link>
  );
}

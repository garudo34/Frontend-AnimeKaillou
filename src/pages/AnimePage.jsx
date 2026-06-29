import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import api from "../api/api";

import Navbar from "../components/Navbar";
import Loader from "../components/Loader";

function AnimePage() {
  const { slug } = useParams();

  const [anime, setAnime] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAnime = async () => {
      try {
        setLoading(true);

        const { data } = await api.get(`/animes/${slug}`);

        setAnime(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadAnime();
  }, [slug]);

  if (loading) {
    return <Loader />;
  }

  if (!anime) {
    return (
      <div className="min-h-screen bg-[#0f0f0f] text-white">
        <Navbar />

        <div className="pt-32 text-center">Anime introuvable</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white">
      <Navbar />

      {/* HERO */}

      <section className="relative h-[65vh] overflow-hidden">
        <img
          src={`http://localhost:3000${anime.banniere}`}
          alt={anime.title}
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/60 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto h-full flex items-end px-6 pb-16">
          <div className="flex flex-col md:flex-row gap-10 items-end">
            <img
              src={`http://localhost:3000${anime.image}`}
              alt={anime.title}
              className="w-[240px] rounded-3xl shadow-2xl border border-white/10"
            />

            <div className="max-w-3xl">
              <h1 className="text-5xl md:text-7xl font-black mb-6 leading-none">
                {anime.title}
              </h1>

              <div className="flex flex-wrap gap-3 mb-6">
                {anime.year && (
                  <div className="bg-red-500/20 border border-red-500/30 px-4 py-2 rounded-full text-sm">
                    {anime.year}
                  </div>
                )}

                {anime.has_ost && (
                  <div className="bg-zinc-800 px-4 py-2 rounded-full text-sm">
                    OST
                  </div>
                )}

                {anime.has_cantonese && (
                  <div className="bg-zinc-800 px-4 py-2 rounded-full text-sm">
                    Cantonais
                  </div>
                )}
              </div>

              <p className="text-zinc-300 leading-relaxed text-lg">
                {anime.synopsis}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}

      <main className="max-w-7xl mx-auto px-6 py-12 space-y-14">
        {/* INFOS */}

        <section>
          <h2 className="text-3xl font-black mb-6">Informations</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-zinc-900 rounded-3xl p-6 border border-white/5">
              <p className="text-zinc-500 text-sm mb-2">Titre original</p>

              <p className="font-semibold">{anime.original_title || "-"}</p>
            </div>

            <div className="bg-zinc-900 rounded-3xl p-6 border border-white/5">
              <p className="text-zinc-500 text-sm mb-2">Titre VF</p>

              <p className="font-semibold">{anime.vf_title || "-"}</p>
            </div>

            <div className="bg-zinc-900 rounded-3xl p-6 border border-white/5">
              <p className="text-zinc-500 text-sm mb-2">Kanji</p>

              <p className="font-semibold">{anime.title_kanji || "-"}</p>
            </div>

            <div className="bg-zinc-900 rounded-3xl p-6 border border-white/5">
              <p className="text-zinc-500 text-sm mb-2">Auteur synopsis</p>

              <p className="font-semibold">{anime.author_synopsis || "-"}</p>
            </div>
          </div>
        </section>

        {/* AUTHORS */}

        {anime.authors?.length > 0 && (
          <section>
            <h2 className="text-3xl font-black mb-6">Auteurs</h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {anime.authors.map((author) => (
                <div
                  key={author.id}
                  className="bg-zinc-900 rounded-2xl p-5 border border-white/5"
                >
                  <h3 className="font-bold text-lg">{author.name}</h3>

                  <p className="text-zinc-400 mt-1">{author.kanji}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* COMPOSERS */}

        {anime.composers?.length > 0 && (
          <section>
            <h2 className="text-3xl font-black mb-6">Compositeurs</h2>

            <div className="grid md:grid-cols-2 gap-4">
              {anime.composers.map((composer) => (
                <div
                  key={composer.id}
                  className="bg-zinc-900 rounded-2xl p-6 border border-white/5"
                >
                  <h3 className="font-bold text-xl">{composer.name}</h3>

                  <p className="text-zinc-400 mt-1">{composer.kanji}</p>

                  {composer.info && (
                    <p className="mt-4 text-zinc-300 text-sm leading-relaxed">
                      {composer.info}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* SONGS */}

        {anime.songs?.length > 0 && (
          <section>
            <h2 className="text-3xl font-black mb-6">Songs</h2>

            <div className="space-y-4">
              {anime.songs.map((song) => (
                <div
                  key={song.id}
                  className="bg-zinc-900 rounded-2xl p-6 border border-white/5"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <h3 className="font-bold text-lg">{song.title}</h3>

                      <p className="text-zinc-400 mt-1 capitalize">
                        {song.type}
                      </p>
                    </div>

                    {song.info && (
                      <div className="text-zinc-300 text-sm max-w-xl">
                        {song.info}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* RELEASES */}

        {anime.releases?.length > 0 && (
          <section>
            <h2 className="text-3xl font-black mb-6">Releases</h2>

            <div className="space-y-3">
              {anime.releases.map((release) => (
                <div
                  key={release.id}
                  className="bg-zinc-900 rounded-2xl p-5 border border-white/5"
                >
                  {release.text}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* OTHER INFOS */}

        {anime.other_infos?.length > 0 && (
          <section>
            <h2 className="text-3xl font-black mb-6">
              Informations complémentaires
            </h2>

            <div className="space-y-3">
              {anime.other_infos.map((info) => (
                <div
                  key={info.id}
                  className="bg-zinc-900 rounded-2xl p-5 border border-white/5"
                >
                  {info.text}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default AnimePage;

import { useEffect, useState } from "react";

import api from "../api/api";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import AnimeCard from "../components/AnimeCard";
import SearchBar from "../components/SearchBar";
import Loader from "../components/Loader";
import SectionTitle from "../components/SectionTitle";

function HomePage() {
  const [animes, setAnimes] = useState([]);
  const [featured, setFeatured] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const loadAnimes = async () => {
      try {
        setLoading(true);

        const { data } = await api.get("/animes", {
          params: {
            search,
            limit: 100,
          },
        });

        setAnimes(data.data);

        if (data.data.length > 0) {
          setFeatured(data.data[0]);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadAnimes();
  }, [search]);

  return (
    <div>
      <Navbar />

      {featured && <Hero anime={featured} />}

      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="mb-10 flex justify-center">
          <SearchBar value={search} onChange={setSearch} />
        </div>

        <SectionTitle>Animes</SectionTitle>

        {loading ? (
          <Loader />
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {animes.map((anime) => (
              <AnimeCard key={anime.id} anime={anime} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default HomePage;


import "./App.css";
import { useState } from "react";

const App = () => {
  const [search, setSearch] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function searchMovie(e) {
    e.preventDefault();

    let apikey = "81716ebe";
    let url = `https://www.omdbapi.com/?apikey=${apikey}&s=${encodeURIComponent(search)}`;

    setLoading(true);
    setError("");

    try {
      const res = await fetch(url);

      if (!res.ok) {
        throw new Error("Movie not found");
      }

      const data = await res.json();

      if (data.Response === "True") {
        setResult(data.Search);
      } else {
        setResult(null);
        setError(data.Error);
      }

      console.log(data);
    }
    catch (err) {
      setError(err.message);
    }
    finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="container">
        <h1>Movie Search App</h1>

        <form onSubmit={searchMovie}>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button type="submit">Search</button>
        </form>

        {loading && <h2>Loading...</h2>}

        {error && <p>{error}</p>}

        <div className="movie-list">
          {result && result.map((movie) => (
            <div className="movie" key={movie.imdbID}>
              <img src={movie.Poster} alt={movie.Title} />
              <h2>{movie.Title}</h2>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default App;

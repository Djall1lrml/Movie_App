import { useState } from "react";
import Movie_card from "../components/Movie_card";
import "../Styles/Home.css";
import { useEffect } from "react";
import { searchmovies, getPopularmovies } from "../api/api.js";
function Home() {
  const [searchquery, setseachquery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, seterror] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPopmovies = async () => {
      try {
        const popularmovies = await getPopularmovies();
        setMovies(popularmovies);
      } catch (err) {
        seterror("failed to load movie");
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    loadPopmovies();
  }, []);
  useEffect(() => {
    if (searchquery === "") {
      getPopularmovies().then(setMovies);
    }
  }, [searchquery]);
  const handlesearch = async (e) => {
    e.preventDefault();
    if (!searchquery.trim()) return;
    if (loading) return;
    setLoading(true);
    try {
      const searchres = await searchmovies(searchquery);
      setMovies(searchres);
      seterror(null);
    } catch (err) {
      seterror("failed to search movie");
      console.log(err);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="home">
      <form onSubmit={handlesearch} className="search_form">
        <input
          type="text"
          placeholder="search for movie"
          className="search_input"
          value={searchquery}
          onChange={(e) => {
            setseachquery(e.target.value);
          }}
        />
        <button type="submit" className="form_btn">
          search
        </button>
      </form>
      {error && <div className="error_message">{error}</div>}
      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <div className="movies_grid">
          {movies.map((m) => (
            <Movie_card movie={m} key={m.id} />
          ))}
          ;
        </div>
      )}
    </div>
  );
}

export default Home;

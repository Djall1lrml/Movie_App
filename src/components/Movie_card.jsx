import "../Styles/Movie_card.css";
import { useMovieContext } from "../context/MovieContext";
function Movie_card({ movie }) {
  const { isfav, addtofav, removefromfav } = useMovieContext();
  const favorite = isfav(movie.id);
  function handlefavclick(e) {
    e.preventDefault();
    if (favorite) removefromfav(movie.id);
    else addtofav(movie);
  }
  return (
    <>
      <div className="movie_card">
        <div className="movie_poster">
          <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} />
          <div className="movie_overlay">
            <button
              className={`fav_btn ${favorite ? "active" : ""}`}
              onClick={handlefavclick}
            >
              ♥
            </button>
          </div>
        </div>
        <div className="movie_info">
          <h3>{movie.title}</h3>
          <p>{movie.release_date?.split("-")[0]}</p>
        </div>
      </div>
    </>
  );
}

export default Movie_card;

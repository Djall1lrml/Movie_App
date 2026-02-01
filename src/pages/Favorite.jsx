import "../Styles/Favorite.css";
import Movie_card from "../components/Movie_card";
import { useMovieContext } from "../context/MovieContext";
function Favorite() {
  const { fav } = useMovieContext();
  if (fav && fav.length > 0) {
    return (
      <div className="Favorites">
        <h2>Your favourites</h2>
        <div className="movies_grid">
          {fav.map((f) => (
            <Movie_card movie={f} key={f.id} />
          ))}
          ;
        </div>
      </div>
    );
  }

  return (
    <div className="favorite-empty">
      <h2>no fav exist</h2>
      <p> add some fav it will appear here</p>
    </div>
  );
}

export default Favorite;

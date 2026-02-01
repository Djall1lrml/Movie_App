/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useContext, useEffect } from "react";
import Favorite from "../pages/Favorite";
const MovieContext = createContext();
export const useMovieContext = () => useContext(MovieContext);
export const MovieProvider = ({ children }) => {
  const [fav, setfav] = useState([]);
  useEffect(() => {
    const storedfavs = localStorage.getItem("favorites");
    if (storedfavs) setfav(JSON.parse(storedfavs));
  }, []);
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(fav));
  }, [fav]);
  const addtofav = (movie) => {
    setfav((prev) => [...prev, movie]);
  };
  const removefromfav = (movieid) => {
    setfav((prev) => prev.filter((movie) => movie.id !== movieid));
  };
  const isfav = (movieid) => {
    return fav.some((movie) => movie.id === movieid);
  };
  const value = {
    fav,
    addtofav,
    removefromfav,
    isfav,
  };
  return (
    <MovieContext.Provider value={value}>{children}</MovieContext.Provider>
  );
};

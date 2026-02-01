import "./Styles/App.css";
import Home from "./pages/Home";
import Favorite from "./pages/Favorite";
import Movie_card from "./components/Movie_card";
import { Route, Routes } from "react-router-dom";
import NavBar from "./components/NavBar";
import { MovieProvider } from "./context/MovieContext";
function App() {
  return (
    <MovieProvider>
      <NavBar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Favorite" element={<Favorite />} />
        </Routes>
      </main>
    </MovieProvider>
  );
}
export default App;

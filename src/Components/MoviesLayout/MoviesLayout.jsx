import { Outlet } from "react-router-dom";
import MovieList from "../MovieList/MovieList";

const MoviesLayout = ({ movies, filteredMovies }) => {
  console.log("MoviesLayout render");

  return (
    <div className="main-container">
      <MovieList movies={filteredMovies} /> {/* filteredMovies pour l'affichage */}
      <Outlet /> {/* Outlet stable */}
    </div>
  );
};

export default MoviesLayout;

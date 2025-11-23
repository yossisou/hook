import { useState, useEffect } from "react";
import MovieList from './Components/MovieList/MovieList';
import AddMovie from "./Components/AddMovie/AddMovie";
import FilterMovie from "./Components/FilerMovie/FilterMovie";
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import data from './movies'
import { Route, Routes } from "react-router-dom";
import NotFound from "./Components/NotFound/NotFound";
import MovieDetails from "./Components/MovieDetails/MovieDetails";
import AppLayout from "./Components/Applayout/Applayout";
import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute";


function App() {
  const [movies, setMovies] = useState([]);
  const [titleFilter, setTitleFilter] = useState("");
  const [rateFilter, setRateFilter] = useState(0);
  const [isAuthenticated, setIsAuthenticated] = useState(localStorage.getItem("isAuthenticated") === "value");
  


  const addMovie = (newMovie) => {
    setMovies([...movies, newMovie]);
  };

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
      parseFloat(movie.rating) >= parseFloat(rateFilter)
  );

  useEffect(() => {
    setMovies(data)
  }, []);

  return (
    <Routes>
      {/* Home */}
      <Route
        path="/"
        element={<AppLayout />}
      > 

      {/* Movies list */}
      <Route
        path="movies"
        element={
          <main className="main-container">
            <MovieList movies={filteredMovies} />
          </main>
        }
      />

      {/* Movie details */}
      <Route
        path="movies/:title"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <MovieDetails movies={movies} />
          </ProtectedRoute>
        }
      />

      {/* Optional test route */}
      <Route path="movies/:number1/:number2" element={<h1>Test</h1>} />

      {/* Filter */}
      <Route
        path="filter"
        element={
          <FilterMovie
            setTitleFilter={setTitleFilter}
            setRateFilter={setRateFilter}
          />
        }
      />

      {/* Add */}
      <Route
        path="add"
        element={
          <header className="app-header animated-entry">
            <AddMovie addMovie={addMovie} />
          </header>
        }
      />

      {/* 404 */}
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>

  );
}

export default App;
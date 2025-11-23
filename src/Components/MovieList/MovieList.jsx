
import MovieCard from '../MovieCard/MovieCard'
import './MovieList.css';

const MovieList = ({movies}) => {

  return (
    <div className="movie-list-container">
      {movies.length > 0 ? (
        <div className="movie-grid">
          {movies.map((movie,index) => (
            <MovieCard key={index} movie={movie} />
          ))}
        </div>
      ) : (
        <p className="no-movies-message">No movies found</p>
      )}
    </div>
  )
}

export default MovieList
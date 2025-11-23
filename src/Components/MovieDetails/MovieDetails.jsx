import { useParams } from "react-router-dom";

const MovieDetails = ({ movies }) => {
  const { title } = useParams();
  const movie = movies.find(m => m.title === title);
  if (!movie) return <p>Movie not found</p>;

  return (
    <div className="movie-details">
      <h2>{movie.title}</h2>
      <p>{movie.description}</p>
      <img src={movie.posterUrl} alt={movie.title} />
    </div>
  );
};

export default MovieDetails;

import Card from 'react-bootstrap/Card';
import './MovieCard.css';
import { FaStar } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const defaultProps = {
  title: "pas de titre",
  description: "inconnu",
  posterUrl: "https://img.freepik.com/vecteurs-libre/pile-design-plat-dessine-main-illustration-livres_23-2149341898.jpg",
  rating: 0
}

const MovieCard = ({ movie = defaultProps }) => {
  const { title, description, posterUrl, rating } = movie;
  const navigate=useNavigate()
const stars = Math.max(0, parseInt(rating, 10) || 0);
  return (
    <Card className="movie-card"  onClick={() => navigate(`/movies/${movie.title}`)}>
      <Card.Img variant="top" src={posterUrl} height={380} width={240} />
      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <Card.Text>{description}</Card.Text>
        <div className="rating">
           {[...Array(stars)].map((_, index) => (
            <FaStar key={index} color="gold" />
          ))}
        </div>
      </Card.Body>
    </Card>
  )
}

export default MovieCard
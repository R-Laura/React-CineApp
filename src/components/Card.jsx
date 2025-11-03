import { Link } from 'react-router-dom';
import { createMovieDetailLink, ROUTES } from '../constants/routes';

export default function Card({ item }) {
  return (
    <div className="card">
      <Link to={createMovieDetailLink(item.id)} className="card-link">
        <div className="card-image">
          <img
            src={item.image_url}
            alt={item.title}
          />
          <div className="card-overlay">
            <span className="card-rating">⭐ {item.stars}</span>
          </div>
        </div>

        <div className="card-content">
          <h3 className="card-title">{item.title}</h3>
          <p className="card-date">{item.year}</p>
          <p className="card-overview">
            {item.description
              ? item.description.length > 100
                ? item.description.substring(0, 100) + '...'
                : item.description
              : 'Sin descripción disponible'}
          </p>
        </div>
      </Link>
    </div>
  );
}
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

export default function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState({})

  useEffect(() => {
    if (!id) return;

    const getMovie = async () => {
      try {
        const url = `https://devsapihub.com/api-movies/${id}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error("Error en la respuesta de la API");

        const data = await res.json();

        document.title = `${data.title} | CineApp`;

        setMovie(data);
      } catch (error) {
        console.error("Error al obtener la película:", error.message);
      }
    };

    getMovie();
  }, [id]);



  return (
    <div className="detail-content">
      {/* <button onClick={handleFavs}>Agregar a favoritos</button> */}
      <div className="detail-poster">
        <img
          src={movie.image_url}
          alt={movie.title}
          onError={(e) => {
            e.target.src = '/no-image.svg';
          }}
        />
      </div>

      <div className="detail-info">
        <h1 className="detail-title">{movie.title}</h1>

        <div className="detail-meta">
          <span className="detail-rating">
            ⭐ {movie.stars?.toFixed(1)}/10
          </span>
          <span className="detail-year">
            {movie.year || 'N/A'}
          </span>
        </div>

        <div className="detail-genres">
          {movie.genre && (
            <span className="genre-tag">
              {movie.genre}
            </span>
          )}
        </div>

        <div className="detail-overview">
          <h3>Sinopsis</h3>
          <p>{movie.description || 'Sin descripción disponible.'}</p>
        </div>
      </div>
    </div>
  )
}

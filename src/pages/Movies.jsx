import { useEffect, useState } from "react";
import Card from "../components/Card";

const url = "https://devsapihub.com/api-movies";

export default function Movies() {
    const [movies, setMovies] = useState([])

    const getMovies = async () => {
        try {
            const res = await fetch(url);
            if (!res.ok) throw new Error("Error en la respuesta de la API");

            const data = await res.json();
            setMovies(data);
        } catch (error) {
            console.error("Error al obtener las películas:", error.message);
        }
    };

    useEffect(() => {
        getMovies()
        document.title = "Movies | CineApp";
    }, [])


    return (
        <section className="cards-grid">
            {movies.map(movie =>
                <Card item={movie} key={movie.id} />
            )
            }
        </section>
    )
}

import { useParams } from "react-router-dom";
import movies from "../data/movies";

function Movie() {
    const { id } = useParams()

    const movie = movies.find((item) => item.id === Number(id))

    if (!movie) {
        return <h3>Фильм не найден</h3>
    }

    return (
        <div>
            <h1>{movie.title}</h1>
            <p>{movie.description}</p>
        </div>
    )
}

export default Movie
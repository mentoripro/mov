import MovieCard from "../components/MovieCard";
import movies from "../data/movies";

function Home() {
    return (
        <div>
            <h1>Фильмы</h1>
            {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
            ))}
        </div>
    )
}

export default Home
import {useState, useEffect} from "react";
import axios from "axios";
import MovieCard from "../Templates/Snippets/MovieCard";

/**
 * useEffect -> uloga: da se neki kod izvrsi kada se ta komponenta renderuje - sprecava infinity loop i poziva se samo jednom
 * React po default-u uvek ucitava sve 2 puta jer je ukljucen <React.StrictMode>
 *     koji proverava dodatno da li radi kod i koristi se u local okruzenju
 */
const Movies = () => {

    const [movieName, setMovieName] = useState("The Lord of the Rings");
    const [movieData, setMovieData] = useState({});

    const searchMovieByTitle = () => {
    axios.get(`${process.env.REACT_APP_OMDBAPI_URL}?t=${movieName}&apikey=${process.env.REACT_APP_OMDBAPI_KEY}`)
            .then(response => setMovieData(response.data))
            .catch(error => console.log(error));
    }

    useEffect(() => {
        searchMovieByTitle();
    }, []); // prazan array ako zelimo da se nesto izvrsi samo jednom



    return (
        <>
            <form>
                <input type="text" onInput={e => setMovieName(e.currentTarget.value)} />
                <button type="button" onClick={searchMovieByTitle}>Search Movie</button>
            </form>

            <MovieCard movie={movieData} />
        </>
    )
}

export default Movies;
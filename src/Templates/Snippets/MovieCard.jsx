
const MovieCard = ({movie}) => {
    return (
        <>
            <img src={movie.Poster} alt=""/>
            <h2>{movie.Title}</h2>
            <p>{movie.Plot}</p>
        </>
    )
}

export default MovieCard;
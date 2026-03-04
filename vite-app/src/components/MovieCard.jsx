const MovieCard=({movie:{title,vote_average,poster_path,original_language}})=>{
    return(
        <div className="">
            <img className="w-65" src={poster_path ?`https://image.tmdb.org/t/p/w500/${poster_path}`:""}/>
            <div className="mt-4">
                <h3>{title}</h3>

                <div className="">
                    <div>
                        <p>{vote_average ? vote_average.toFixed(1):"N/A"}</p>
                    </div>

                    <span>.</span>
                    <p>{original_language}</p>
                </div>
            </div>
        </div>

    )
}

export default MovieCard;
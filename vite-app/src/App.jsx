import { useEffect, useState } from "react"
import Search from "./components/search"
import MovieCard from "./components/MovieCard"
import {useDebounce} from "react-use"

const API_BAE_URL="https://api.themoviedb.org/3"

const API_KEY=import.meta.env.VITE_TMDB_API_KEY

const API_OPTIONS={
  method:"GET",
  headers:{
    accept:"application/json",
    Authorization:`Bearer ${API_KEY}`
  }
}


const App = () => {

  const [searchTerm, setSearchTerm]=useState("")
  const [errorMsg,setErrorMsg]=useState("")
        const [movieList,setMovieList]=useState([])
      const [isLoading,setIsLoading]=useState(false)

  const [debounceSearch, setDebounceSearch]=useState("")

  useDebounce(()=>
    setDebounceSearch(searchTerm),500,[searchTerm]
  )

  const fetchMovies=async (query="")=>{
    setIsLoading(true)
    setErrorMsg("")
    try{
      const endpoint=query ?
        `${API_BAE_URL}/search/movie?query=${encodeURIComponent(query)}`
        :`${API_BAE_URL}/discover/movie?sort_bu=popularity.desc`

      const response=await fetch(endpoint,API_OPTIONS)

      if(!response.ok){
        throw new Error("faliles to fetch")
      }
      
      const data=await response.json()

      if(data.Response==="False"){
        setErrorMsg(data.Error || "failed to fetch movies")
        setMovieList([])
        return
      }
      setMovieList(data.results || [])
    }
    catch(err){
      console.error(err.message);
      setErrorMsg("error fetching movies")
    }
    finally{
      setIsLoading(false)
    }
  }

  useEffect(()=>{
    fetchMovies(searchTerm)
  },[debounceSearch])

  return (
    <main>
      <div className="pattern"></div>

      <div className="wrapper">
        <header>
          Find <span className="">Movies</span>
          you'll enjoy
        </header>

        <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
        <p>{searchTerm}</p>

        <section>
          <h2>All movies</h2>
          {isLoading?(
            <p>LOading...</p>
          ): errorMsg?(
            <p>{errorMsg}</p>
          ):(
            <ul className="flex flex-wrap justify-center gap-6">
              {movieList.map((movie)=>(
                <MovieCard key={movie.id} movie={movie}/>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  )
}

export default App

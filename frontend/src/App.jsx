import './App.css'
import MovieCard from "./components/MovieCard" 

function App() {

  return (
    <>
     <MovieCard movie={{title: "merii hai", release_date:"2026"}}/>
     <MovieCard movie={{title: "teri hai", release_date:"2026"}}/>
     <MovieCard movie={{title: "humari hai", release_date:"2026"}}/>
     <MovieCard movie={{title: "subki hai", release_date:"2026"}}/>

    </>
  )
}



export default App

import React from 'react'
import { useState } from 'react'

const Movie = () => {

    const [movie,setMovie] = useState({
        movies:"Car3",
        ratings:9,
    });

    const changeRate =()=> setMovie({...movie, ratings:5});

    const [movies,setMovies] = useState([
        {id: 1, mov:"SpiderMan", rate: 8},
        {id: 2, mov:"SuperMan", rate: 9}
    ]);

    const changeMovie = ()=>{
        setMovies(movies.map((m)=>(m.id == 1 ?{...movies , mov:"John Wick 2", rate: 9}: m)));
    };

  return (
    <div>
        <h1>Movie:{movie.movies}</h1>
        <h1>Rating:{movie.ratings}</h1>
        <button onClick={changeRate}>Rating.!</button>


        {movies.map(m=>(
            <ul key = {m.id}>
                <li>Movie:{m.mov}</li>
                <li>Rating:{m.rate}</li>
            </ul>
        ))}
        <button onClick={changeMovie}>change Movie</button>

    </div>
  );
};

export default Movie;
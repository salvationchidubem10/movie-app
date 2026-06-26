import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

export default function MovieDetails(){

    const [movies, setMovies] = useState(null);
    const {id} = useParams();
    const navigate = useNavigate();
    useEffect( () => {
            axios.get(`https://movie-backend-2-xs90.onrender.com/api/movie/${id}`)
            .then((response) => {
                const foundMovie = response.data.find(m => m.id === Number(id));
                setMovies(foundMovie);
                //console.log(response.data);
            })
            .catch((error) => {
                console.error('Error fetching movies:', error);
            });
    }, [id]);

    if (!movies) {
        return <div className="load-movie">Loading movie details...</div>;
    }
    return(
        
        <div className="movie-details" style={{paddingBottom:"30px"}}>
            <button onClick={()=>navigate(-1)} className="back-btn">
                Back
            </button>
            <h3>{movies.title}</h3>
            <img src={`https://image.tmdb.org/t/p/w500${movies.poster_path}`} alt={movies.title} />
            <p><b>Overview:</b> {movies.overview}</p>
            <p><b>Language:</b> {movies.original_language}</p>
            <p><b>Release Date:</b> {movies.release_date}</p>
            <p><b>Popularity:</b> {movies.popularity}</p>
            <p><b>Original Title:</b> {movies.original_title}</p>
            <p style={{fontWeight:'bolder'}}>{movies.adult ? '18+' : 'All ages'}</p>
        </div>
    );
}
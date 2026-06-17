import React from 'react';
import { useNavigate } from 'react-router-dom';


export default function MovieCard({movie}) {
    const navigate = useNavigate();
    const handleClick = () => {
        navigate(`/movie/${movie.id}`)
    }

    return(
        <div className='movie-card' onClick={handleClick}>
            <img style={{width:"100%"}} className='poster' src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
            <h3 className='movie-title'><span>Title: </span>{movie.title}</h3>
            <p className='movie-desc'><b>Description: </b>{movie.overview.substring(0, 100)}...</p>
            <p className='release-date'><b>Release Date: </b>{movie.release_date}</p>
        </div>
    );
}

import React, { useEffect, useState } from "react";
import MovieCard from "./MovieCard";
import axios from "axios";
import NavBar from "../components/NavBar";
import SearchBar from "../components/SeaarchBar";

export default function MovieList() {
    const [movies, setMovies] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [filteredMovie, setFilteredMovie] = useState([]);
    useEffect( () => {
        axios.get('https://movie-backend-2-xs90.onrender.com/api/movie')
        .then((response) => {
            setMovies(response.data);
        })
        .catch((error) => {
            console.error('Error fetching movies:', error);
        });
    }, []);
    
    useEffect(() => {
        let results = [...movies];

        if (searchQuery.trim() !== '') {
            results = results.filter(
                (movie) => (
                    movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    movie.overview.toLowerCase().includes(searchQuery.toLowerCase())
                )
            );
        }
        setFilteredMovie(results);
    }, [searchQuery, movies, setFilteredMovie]);

    const handleSearch = (input) =>{
        setSearchQuery(input);
    }

    return(
        <div>
            <NavBar />
            <SearchBar onsearch={handleSearch}/>
            {filteredMovie.length>0 ?
            <div className="movie-list">
                {filteredMovie.map((m) =>
                    <MovieCard key = {m.id} movie = {m} />
                )}
            
            </div>
                :
                <p>Error fetching movies</p>}
        </div>

    );
}
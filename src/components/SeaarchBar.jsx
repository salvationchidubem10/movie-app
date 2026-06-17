import React, { useState } from 'react';

export default function SearchBar({onsearch}) {
    const [search, setSearch] = useState('');

    const handleSearch = (e)=> {
        const val = e.target.value;
        setSearch(val);
        onsearch(val);
    }

    return(
        <div className='search'>
            <input 
            type="text" 
            placeholder='Search any movie...'
            value={search}
            onChange={handleSearch}/>
        </div>
    );

}
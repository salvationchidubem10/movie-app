import {Link} from 'react-router-dom'
const NavBar = () => {
    return(
        <div>
            <nav className="navbar">
                <Link className="logo" to="/movies">
                    <h2>Movie home</h2>
                </Link>

                <input type="checkbox" id="menu-btn" className="menu-btn"/>
                <label htmlFor="menu-btn" className="menu-icon"><span className="navicon"></span></label>

                <ul className="nav-link">
                    <Link className='links' to="/movies">Home</Link>
                    <Link className='tv'>TV show</Link>
                    <Link className='tv'>Movies</Link>
                    <Link to='/' className='links'>Logout</Link>

                </ul>
            </nav>
        </div>
    )
}

export default NavBar;
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import MovieDetails from './components/MovieDetails';
import MovieList from './pages/MovieList';
import SplashScreen from './components/SplashScreen';

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/splash-screen" element={<SplashScreen />} />
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/movies" element={<MovieList />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

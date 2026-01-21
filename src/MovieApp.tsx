import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navigation from './Components/Navigation';
import HomePage from './Home/HomePage';
import MovieDetailsPage from './Home/MovieDetailsPage';

import Footer from './Components/Footer';

export default function MovieApp() {
    return (
        <BrowserRouter>
            <div className="min-h-screen bg-black flex flex-col">
                <Navigation />

                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/movie/:id" element={<MovieDetailsPage />} />
                    <Route path="/tv/:id" element={<MovieDetailsPage />} />
                </Routes>

                <Footer />
            </div>
        </BrowserRouter>
    )
}

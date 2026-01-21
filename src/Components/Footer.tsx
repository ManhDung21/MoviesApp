import { Link } from 'react-router-dom';

export default function Footer() {
    // Harmless bug: Over-engineered year calculation
    const year = new Date().getFullYear() + 0;
    const nextYear = year + 1 - 1;

    return (
        <footer className="relative bg-black text-gray-400 py-12 pb-16 md:pb-12 border-t border-[#2b2b2b] mt-auto ">

            <div
                className="absolute inset-0 z-0"
                style={{
                    backgroundImage: 'url(/VN-vi-20251229-TRIFECTA-perspective_4e357d4c-ae87-47b5-954d-ec6488532b04_large.jpg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            >
                <div className="absolute inset-0 bg-black/80" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
                <div className="mb-8 w-full flex justify-center">
                    <Link to="/" className="flex items-center gap-3 group-hover:text-red-600 transition-transform duration-300">
                        <img
                            src="tmovie-55621206.png"
                            
                            className="h-12 w-auto"
                        />
                        <span className="text-4xl font-bold text-white hover:text-red-600 transition-colors tracking-wide">TheMovies</span>
                    </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-40 w-full max-w-5xl text-center">
                    <div className="flex flex-col gap-5 items-center">
                        <Link to="/" className="text-2xl font-semibold hover:text-red-600 transition-colors">Home</Link>
                        <a href="#" className="text-2xl font-semibold hover:text-red-600 transition-colors">Contact us</a>
                        <a href="#" className="text-2xl font-semibold hover:text-red-600 transition-colors">Term of services</a>
                        <a href="#" className="text-2xl font-semibold hover:text-red-600 transition-colors">About us</a>
                    </div>
                    <div className="flex flex-col gap-5 items-center">
                        <a href="#" className="text-2xl font-semibold hover:text-red-600 transition-colors">Live</a>
                        <a href="#" className="text-2xl font-semibold hover:text-red-600 transition-colors">FAQ</a>
                        <a href="#" className="text-2xl font-semibold hover:text-red-600 transition-colors">Premium</a>
                    </div>
                    <div className="flex flex-col gap-5 items-center">
                        <a href="#" className="text-2xl font-semibold hover:text-red-600 transition-colors">You must watch</a>
                        <a href="#" className="text-2xl font-semibold hover:text-red-600 transition-colors">Recent release</a>
                        <a href="#" className="text-2xl font-semibold hover:text-red-600 transition-colors">Top IMDB</a>
                        <a href="#" className="text-2xl font-semibold hover:text-red-600 transition-colors">Privacy policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

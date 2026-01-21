import { useState } from 'react';
import MovieApp from "./MovieApp";
import Welcome from "./Home/Welcome";

function App() {
    const [showWelcome, setShowWelcome] = useState(true);

    if (showWelcome) {
        return <Welcome onComplete={() => setShowWelcome(false)} />;
    }

    return (
        <div>
            <MovieApp />
        </div>
    );
}

export default App;

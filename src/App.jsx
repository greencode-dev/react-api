import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
    const [actors, setActors] = useState([]);
    const [actresses, setActresses] = useState([]);

    useEffect(() => {
        // Fetch actors data
        axios
            .get('https://lanciweb.github.io/demo/api/actors/')
            .then((response) => {
                setActors(response.data);
            })
            .catch((error) => {
                console.error('Error fetching data:', error);
            });
        // Fetch actresses data
        axios
            .get('https://lanciweb.github.io/demo/api/actresses/')
            .then((response) => {
                setActresses(response.data);
            })
            .catch((error) => {
                console.error('Error fetching data:', error);
            });
    }, []);

    return (
        <>
            <div className="container">
                <h1>React API</h1>
                {/* Display actors */}
                <h2>Actors</h2>
                <div className="flex-container flex-wrap gap-1">
                    {actors.map((actor) => (
                        <div className="card" key={actor.id}>
                            <img src={actor.image} alt={actor.name} className="card-image" />
                            <div className="card-info">
                                <h3>{actor.name}</h3>
                                <p>
                                    Birth Year: {actor.birth_year} - Nationality: {actor.nationality}
                                </p>
                                <p>Biography: {actor.biography}</p>
                                <p>Awards: {actor.awards}</p>
                                <div>
                                    Movies:
                                    <ul>
                                        {actor.most_famous_movies?.map((movie, index) => (
                                            <li key={index}>{movie}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                {/* Display actresses */}
                <h2>Actresses</h2>
                <div className="flex-container flex-wrap gap-1">
                    {actresses.map((actress) => (
                        <div className="card" key={actress.id}>
                            <img src={actress.image} alt={actress.name} className="card-image" />
                            <div className="card-info">
                                <h3>{actress.name}</h3>
                                <p>
                                    Birth Year: {actress.birth_year} - Nationality:{' '}
                                    {actress.nationality}
                                </p>
                                <p>Biography: {actress.biography}</p>
                                <p>Awards: {actress.awards}</p>
                                <div>
                                    Movies:
                                    <ul>
                                        {actress.most_famous_movies?.map((movie, index) => (
                                            <li key={index}>{movie}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}

export default App;

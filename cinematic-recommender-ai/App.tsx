import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Movie } from './types';
import { getMovies } from './services/movieService';
import MovieCard from './components/MovieCard';
import MovieDetails from './components/MovieDetails';
import RecommendationList from './components/RecommendationList';
import Header from './components/Header';
import { RecommendationModel } from './ml/recommendationModel';

const App: React.FC = () => {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
    const [recommendations, setRecommendations] = useState<Movie[]>([]);
    const [recommendationType, setRecommendationType] = useState<'knn' | 'svm' | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [industryFilter, setIndustryFilter] = useState<string>('');
    const [genreFilter, setGenreFilter] = useState<string>('');
    const [filteredMovies, setFilteredMovies] = useState<Movie[]>([]);

    useEffect(() => {
        const movieData = getMovies();
        setMovies(movieData);
    }, []);

    const recommendationModel = useMemo(() => {
        if (movies.length === 0) return null;
        const model = new RecommendationModel();
        model.train(movies);
        return model;
    }, [movies]);

    const allGenres = useMemo(() => {
        const genres = new Set<string>();
        movies.forEach(movie => {
            movie.genres.forEach(genre => genres.add(genre));
        });
        return Array.from(genres).sort();
    }, [movies]);

    const industries = useMemo(() => {
        const industrySet = new Set<string>(movies.map(m => m.industry));
        return Array.from(industrySet).sort();
    }, [movies]);

    useEffect(() => {
        let filteredData = movies;

        if (searchTerm) {
            const lowercasedFilter = searchTerm.toLowerCase();
            filteredData = filteredData.filter(item =>
                item.title.toLowerCase().includes(lowercasedFilter)
            );
        }

        if (industryFilter) {
            filteredData = filteredData.filter(item => item.industry === industryFilter);
        }

        if (genreFilter) {
            filteredData = filteredData.filter(item => item.genres.includes(genreFilter));
        }

        setFilteredMovies(filteredData);
    }, [searchTerm, industryFilter, genreFilter, movies]);

    const handleSelectMovie = (movie: Movie) => {
        setSelectedMovie(movie);
        setRecommendations([]);
        setRecommendationType(null);
        window.scrollTo(0, 0);
    };

    const handleBack = () => {
        setSelectedMovie(null);
        setRecommendations([]);
        setRecommendationType(null);
    };

    const handleGetRecommendations = useCallback((type: 'knn' | 'svm') => {
        if (!selectedMovie || !recommendationModel) return;
        setIsLoading(true);
        setRecommendationType(type);
        setTimeout(() => {
            const recs = type === 'knn'
                ? recommendationModel.getKnnRecommendations(selectedMovie, 5)
                : recommendationModel.getSvmRecommendations(selectedMovie, 5);
            setRecommendations(recs);
            setIsLoading(false);
        }, 500);
    }, [selectedMovie, recommendationModel]);

    return (
        <div className="min-h-screen bg-brand-primary font-sans">
            <Header 
                onSearch={setSearchTerm}
                onIndustryChange={setIndustryFilter}
                onGenreChange={setGenreFilter}
                genres={allGenres}
                industries={industries}
            />
            
            <main className="container mx-auto px-4 py-8">
                {selectedMovie ? (
                    <MovieDetails
                        movie={selectedMovie}
                        onBack={handleBack}
                        onGetRecommendations={handleGetRecommendations}
                    />
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 md:gap-8">
                        {filteredMovies.map(movie => (
                            <MovieCard key={movie.id} movie={movie} onSelectMovie={handleSelectMovie} />
                        ))}
                    </div>
                )}

                {selectedMovie && (
                    <RecommendationList
                        movies={recommendations}
                        isLoading={isLoading}
                        type={recommendationType}
                        onSelectMovie={handleSelectMovie}
                    />
                )}
            </main>

            <footer className="text-center py-6 border-t border-brand-secondary mt-12">
                <p className="text-brand-text-secondary">© 2024 Cinematic Recommender AI. All Rights Reserved.</p>
            </footer>
        </div>
    );
};

export default App;

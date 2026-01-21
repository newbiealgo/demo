
import React from 'react';
import { Movie } from '../types';
import MovieCard from './MovieCard';

interface RecommendationListProps {
    movies: Movie[];
    isLoading: boolean;
    type: 'knn' | 'svm' | null;
    onSelectMovie: (movie: Movie) => void;
}

const RecommendationList: React.FC<RecommendationListProps> = ({ movies, isLoading, type, onSelectMovie }) => {
    if (!type) return null;

    const titles = {
        knn: 'Similar Movies (KNN)',
        svm: 'You Might Also Like (SVM)'
    };

    return (
        <div className="mt-16">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 border-l-4 border-brand-accent pl-4">{titles[type]}</h2>
            {isLoading ? (
                <div className="text-center p-8">
                    <p className="text-brand-text-secondary">Finding recommendations...</p>
                </div>
            ) : movies.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
                    {movies.map(movie => (
                        <MovieCard key={`${type}-${movie.id}`} movie={movie} onSelectMovie={onSelectMovie} />
                    ))}
                </div>
            ) : (
                <div className="text-center p-8 bg-brand-secondary rounded-lg">
                    <p className="text-brand-text-secondary">No recommendations found.</p>
                </div>
            )}
        </div>
    );
};

export default RecommendationList;

import React from 'react';
import { Movie } from '../types';

interface MovieDetailsProps {
    movie: Movie;
    onBack: () => void;
    onGetRecommendations: (type: 'knn' | 'svm') => void;
}

const MovieDetails: React.FC<MovieDetailsProps> = ({ movie, onBack, onGetRecommendations }) => {
    return (
        <div className="animate-fade-in">
            <button
                onClick={onBack}
                className="mb-8 flex items-center gap-2 text-brand-text-secondary hover:text-brand-accent transition-colors duration-300"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                </svg>
                Back to List
            </button>

            <div className="flex flex-col md:flex-row gap-8 md:gap-12">
                <div className="md:w-2/5 flex-shrink-0">
                    <img
                        src={movie.posterUrl}
                        alt={`${movie.title} poster`}
                        className="rounded-lg shadow-2xl w-full"
                    />
                </div>
                <div className="md:w-3/5">
                    <h2 className="text-4xl md:text-5xl font-bold text-white">{movie.title} <span className="text-2xl text-brand-text-secondary font-normal">({movie.year})</span></h2>
                    <p className="text-lg text-brand-text-secondary mt-2">{movie.industry}</p>
                    <div className="flex items-center gap-4 mt-4 text-brand-text-primary">
                        <span className="flex items-center gap-1 font-bold">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                            {movie.rating} / 10
                        </span>
                    </div>

                    <div className="mt-6">
                        <h3 className="text-xl font-semibold text-white mb-2">Genres</h3>
                        <div className="flex flex-wrap gap-2">
                            {movie.genres.map(genre => (
                                <span key={genre} className="bg-brand-secondary text-brand-text-secondary text-sm font-medium px-3 py-1 rounded-full">{genre}</span>
                            ))}
                        </div>
                    </div>

                    <p className="mt-6 text-brand-text-primary leading-relaxed">{movie.description}</p>
                    
                    <div className="mt-6 text-sm">
                        <p><strong className="text-brand-text-secondary">Director:</strong> {movie.director}</p>
                        <p><strong className="text-brand-text-secondary">Stars:</strong> {movie.leadActors.join(', ')}</p>
                    </div>

                    <div className="mt-8 border-t border-brand-secondary pt-8">
                        <h3 className="text-xl font-semibold text-white mb-4">Find Similar Movies</h3>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <button onClick={() => onGetRecommendations('knn')} className="bg-brand-accent hover:bg-orange-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300 w-full sm:w-auto">
                                Find Similar
                            </button>
                            <button onClick={() => onGetRecommendations('svm')} className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300 w-full sm:w-auto">
                                You Might Also Like
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieDetails;
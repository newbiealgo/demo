
import React from 'react';
import { Movie } from '../types';

interface MovieCardProps {
    movie: Movie;
    onSelectMovie: (movie: Movie) => void;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, onSelectMovie }) => {
    return (
        <div
            className="bg-brand-secondary rounded-lg overflow-hidden shadow-lg cursor-pointer group transform hover:-translate-y-2 transition-transform duration-300"
            onClick={() => onSelectMovie(movie)}
        >
            <img 
                src={movie.posterUrl} 
                alt={`${movie.title} poster`} 
                className="w-full h-auto object-cover aspect-[2/3] group-hover:opacity-75 transition-opacity duration-300" 
            />
            <div className="p-3">
                <h3 className="text-sm font-bold text-brand-text-primary truncate" title={movie.title}>{movie.title}</h3>
                <p className="text-xs text-brand-text-secondary">{movie.industry}</p>
            </div>
        </div>
    );
};

export default MovieCard;

import React from 'react';

interface HeaderProps {
    onSearch: (term: string) => void;
    onIndustryChange: (industry: string) => void;
    onGenreChange: (genre: string) => void;
    genres: string[];
    industries: string[];
}

const Header: React.FC<HeaderProps> = ({ onSearch, onIndustryChange, onGenreChange, genres, industries }) => {
    const selectStyles = "bg-brand-primary text-white border-2 border-brand-secondary focus:border-brand-accent focus:ring-0 rounded-full py-2 px-4 transition-colors duration-300 appearance-none";
    
    return (
        <header className="bg-brand-secondary sticky top-0 z-50 shadow-lg">
            <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
                <h1 className="text-2xl md:text-3xl font-bold text-white tracking-wider flex-shrink-0">
                    <span className="text-brand-accent">Cinematic</span> Recommender
                </h1>
                <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
                    <div className="relative w-full sm:w-auto">
                         <input
                            type="text"
                            placeholder="Search movies..."
                            onChange={(e) => onSearch(e.target.value)}
                            className="bg-brand-primary text-white placeholder-brand-text-secondary border-2 border-brand-secondary focus:border-brand-accent focus:ring-0 rounded-full py-2 px-4 w-full sm:w-64 transition-colors duration-300"
                        />
                         <svg className="w-5 h-5 absolute right-4 top-1/2 -translate-y-1/2 text-brand-text-secondary pointer-events-none" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                    <select onChange={(e) => onIndustryChange(e.target.value)} className={`${selectStyles} w-full sm:w-auto`}>
                        <option value="">All Industries</option>
                        {industries.map(industry => <option key={industry} value={industry}>{industry}</option>)}
                    </select>
                     <select onChange={(e) => onGenreChange(e.target.value)} className={`${selectStyles} w-full sm:w-auto`}>
                        <option value="">All Genres</option>
                        {genres.map(genre => <option key={genre} value={genre}>{genre}</option>)}
                    </select>
                </div>
            </div>
        </header>
    );
};

export default Header;
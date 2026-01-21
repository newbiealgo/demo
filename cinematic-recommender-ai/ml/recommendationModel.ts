import { Movie } from '../types';

type MovieVector = {
    id: number;
    vector: number[];
};

export class RecommendationModel {
    private movies: Movie[] = [];
    private movieVectors: MovieVector[] = [];
    private genreMap: Map<string, number> = new Map();
    private directorMap: Map<string, number> = new Map();
    private actorMap: Map<string, number> = new Map();
    private featureSize: number = 0;

    /**
     * "Trains" the model by vectorizing the movie dataset.
     */
    public train(movies: Movie[]): void {
        this.movies = movies;
        this.buildVocabularies(movies);

        this.movieVectors = movies.map(movie => ({
            id: movie.id,
            vector: this.vectorize(movie),
        }));
    }

    /**
     * Gets recommendations using a K-Nearest Neighbors approach based on Cosine Similarity.
     */
    public getKnnRecommendations(targetMovie: Movie, k: number): Movie[] {
        const targetVector = this.movieVectors.find(v => v.id === targetMovie.id)?.vector;
        if (!targetVector) return [];

        const recommendations = this.movieVectors
            .filter(v => v.id !== targetMovie.id)
            .map(v => {
                const similarity = this.cosineSimilarity(targetVector, v.vector);
                return { id: v.id, similarity };
            })
            .sort((a, b) => b.similarity - a.similarity)
            .slice(0, k);

        return recommendations.map(rec => this.movies.find(m => m.id === rec.id)!);
    }

    /**
     * Gets recommendations using a simulated SVM with a weighted scoring system on the vectors.
     */
    public getSvmRecommendations(targetMovie: Movie, count: number): Movie[] {
        const targetDetails = this.movies.find(m => m.id === targetMovie.id);
        if (!targetDetails) return [];

        const recommendations = this.movies
            .filter(movie => movie.id !== targetMovie.id)
            .map(movie => {
                let score = 0;
                
                // Weighted features
                const commonGenres = movie.genres.filter(genre => targetDetails.genres.includes(genre));
                score += commonGenres.length * 2;

                if (movie.director === targetDetails.director) {
                    score += 3;
                }
                
                const commonActors = movie.leadActors.filter(actor => targetDetails.leadActors.includes(actor));
                score += commonActors.length * 1.5;

                const ratingDifference = Math.abs(movie.rating - targetDetails.rating);
                if (ratingDifference < 1) {
                    score += 1;
                }

                return { movie, score };
            })
            .sort((a, b) => b.score - a.score)
            .slice(0, count)
            .map(item => item.movie);

        return recommendations;
    }

    /**
     * Builds mapping from feature (genre, director, actor) to a unique index.
     */
    private buildVocabularies(movies: Movie[]): void {
        const genres = new Set<string>();
        const directors = new Set<string>();
        const actors = new Set<string>();

        movies.forEach(movie => {
            movie.genres.forEach(g => genres.add(g));
            directors.add(movie.director);
            movie.leadActors.forEach(a => actors.add(a));
        });

        this.genreMap = new Map(Array.from(genres).map((g, i) => [g, i]));
        this.directorMap = new Map(Array.from(directors).map((d, i) => [d, i + genres.size]));
        this.actorMap = new Map(Array.from(actors).map((a, i) => [a, i + genres.size + directors.size]));
        
        this.featureSize = this.genreMap.size + this.directorMap.size + this.actorMap.size;
    }

    /**
     * Converts a movie object into a numerical vector.
     */
    private vectorize(movie: Movie): number[] {
        const vector = new Array(this.featureSize).fill(0);

        movie.genres.forEach(genre => {
            if (this.genreMap.has(genre)) {
                vector[this.genreMap.get(genre)!] = 1;
            }
        });

        if (this.directorMap.has(movie.director)) {
            vector[this.directorMap.get(movie.director)!] = 1;
        }

        movie.leadActors.forEach(actor => {
            if (this.actorMap.has(actor)) {
                vector[this.actorMap.get(actor)!] = 1;
            }
        });

        return vector;
    }

    /**
     * Calculates the cosine similarity between two vectors.
     */
    private cosineSimilarity(vecA: number[], vecB: number[]): number {
        let dotProduct = 0;
        let normA = 0;
        let normB = 0;
        for (let i = 0; i < vecA.length; i++) {
            dotProduct += vecA[i] * vecB[i];
            normA += vecA[i] ** 2;
            normB += vecB[i] ** 2;
        }
        const denominator = Math.sqrt(normA) * Math.sqrt(normB);
        return denominator === 0 ? 0 : dotProduct / denominator;
    }
}

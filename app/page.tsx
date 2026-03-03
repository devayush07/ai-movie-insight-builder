"use client";
import { useState } from "react";

export default function Home() {
  const [movieId, setMovieId] = useState("");
  const [movie, setMovie] = useState<any>(null);
  const [error, setError] = useState("");

  const fetchMovie = async () => {
    setError("");
    setMovie(null);

    const response = await fetch("/api/movie", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ movieId }),
    });

    const data = await response.json();

    if (!response.ok) {
      setError(data.error);
    } else {
      setMovie(data);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-10">
      <h1 className="text-3xl font-bold mb-6">
        🎬 AI Movie Insight Builder
      </h1>

      <div className="flex gap-2">
        <input
          className="border rounded px-4 py-2 w-80"
          placeholder="Enter IMDb ID (e.g., tt0133093)"
          value={movieId}
          onChange={(e) => setMovieId(e.target.value)}
        />
        <button
          onClick={fetchMovie}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Search
        </button>
      </div>

      {error && (
        <p className="text-red-500 mt-4">{error}</p>
      )}

      {movie && (
        <div className="bg-white shadow-lg rounded-lg p-6 mt-8 max-w-3xl w-full">
          <div className="flex gap-6">
            <img
              src={movie.movie.Poster}
              alt="Poster"
              className="w-48 rounded"
            />
            <div>
              <h2 className="text-2xl font-bold">
                {movie.movie.Title}
              </h2>
              <p><strong>Year:</strong> {movie.movie.Year}</p>
              <p><strong>Rating:</strong> {movie.movie.imdbRating}</p>
              <p><strong>Actors:</strong> {movie.movie.Actors}</p>
            </div>
          </div>

          <p className="mt-4">{movie.movie.Plot}</p>

          <div className="mt-6 p-4 bg-gray-50 rounded">
            <h3 className="font-semibold text-lg mb-2">
              AI Sentiment Summary
            </h3>
            <p>{movie.sentiment.summary}</p>

            <span
              className={`inline-block mt-3 px-3 py-1 rounded text-white ${
                movie.sentiment.classification === "Positive"
                  ? "bg-green-500"
                  : movie.sentiment.classification === "Negative"
                  ? "bg-red-500"
                  : "bg-yellow-500"
              }`}
            >
              {movie.sentiment.classification}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
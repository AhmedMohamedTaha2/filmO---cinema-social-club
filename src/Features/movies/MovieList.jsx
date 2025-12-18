import React from "react";
import Movie from "./Movie";
import NoMovieAvailableComponent from "./NoMovieAvailable";
import { useSelector } from "react-redux";

export default function MovieList() {
  const movies = useSelector((state) => state.movies.search.movies) || [];

  if (movies.length > 0) {
    return (
      <>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 overflow-x-hidden">
          {movies.map((movie) => (
            <Movie key={movie.id} movie={movie} />
          ))}
        </div>
      </>
    );
  } else {
    return (
      <>
        <NoMovieAvailableComponent />
      </>
    );
  }
}

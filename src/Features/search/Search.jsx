import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSearchTerm, fetchSearchThunk } from "../movies/moviesSlice";
import { PiBroomBold } from "react-icons/pi";
import { FcSearch } from "react-icons/fc";

const SearchComponent = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const searchTerm = useSelector((state) => state.movies.searchTerm);
  const isLoading = useSelector((state) => state.movies.search.isLoading);

  const handleSearchChange = (event) => {
    dispatch(setSearchTerm(event.target.value));
  };

  useEffect(() => {
    if (!searchTerm) {
      return;
    }

    const delayDebounceFn = setTimeout(() => {
      dispatch(fetchSearchThunk({ term: searchTerm, page: 1 }));
      navigate("/search");
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, dispatch, navigate]);

  const handleClearSearch = () => {
    dispatch(setSearchTerm(""));
  };

  return (
    <div className="relative w-full md:w-96">
      <div className="relative flex items-center">
        <FcSearch className="absolute left-3 text-xl text-gray-400" />

        <input
          type="text"
          placeholder="Search movies..."
          value={searchTerm}
          onChange={handleSearchChange}
          disabled={isLoading}
          className={`w-full pl-10 pr-12 py-3
            bg-slate-500/10
            text-gray-100
            placeholder-gray-400
            rounded-xl
            outline-none
            border ${
              isLoading
                ? "border-sky-500/50 cursor-not-allowed"
                : "border-gray-700"
            }
            focus:border-sky-500
            focus:ring-2
            focus:ring-sky-500/20
            focus:outline-none
            transition-all duration-300
          `}
        />

        {searchTerm && (
          <button
            type="button"
            onClick={handleClearSearch}
            className="absolute right-3 text-lg text-gray-400 hover:text-white transition-colors"
            disabled={isLoading}
            aria-label="Clear Search"
          >
            <PiBroomBold />
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchComponent;

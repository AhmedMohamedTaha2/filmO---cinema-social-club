export function debounceTimer(searchTerm, page, fetchMovies) {
    const debounceTimer = setTimeout(() => {
          if (searchTerm) {
            fetchMovies(page);
          }
        }, 500);
    
        return () => clearTimeout(debounceTimer);
}
export function ScrollToTopLogic(containerRef){
    containerRef.current.scrollTo({ top: 0, behavior: "smooth" });
}   
export function DataFormatting()

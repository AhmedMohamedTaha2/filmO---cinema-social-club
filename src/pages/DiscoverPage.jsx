import React, { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'          // add this
import { motion, AnimatePresence } from 'framer-motion'
import Search from '../ui/atoms/Search'
import DiscoverLayout from '../ui/layouts/DiscoverLayout'
import SearchPrompt from '../pages/SearchPrompt'
import { useDebounce } from '../utils/useDebounce'
import { clearSearchResults, fetchSearch } from '../features/movies/moviesSlice' // add this

export default function DiscoverPage() {
  const dispatch = useDispatch()
  const [rawQuery, setRawQuery] = useState("")

  // ✅ Hook at top level — not inside a function
  const debouncedQuery = useDebounce(rawQuery, 500)

  // ✅ This is where you dispatch — watching debouncedQuery, not rawQuery
  useEffect(() => {
    if (debouncedQuery.trim().length > 2) {
      dispatch(clearSearchResults())
      dispatch(fetchSearch({query: debouncedQuery}))
    }
  }, [debouncedQuery, dispatch])

  const handleInputChange = (e) => {
    setRawQuery(e.target.value) // ✅ just update raw state, nothing else
  }

  return (
    <div className="min-h-screen bg-bg pt-20 px-4 md:px-10 pb-16 md:pt-28 flex flex-col items-center rtl" dir="rtl">
      <div className="flex flex-col items-center mb-8 md:mb-12 w-full text-center">
        <h1 className="text-3xl md:text-5xl lg:text-7xl font-black text-white mb-4 tracking-tighter italic uppercase">
          اكتشف <span className="text-primary italic">عالمك</span> السينمائي
        </h1>
        <p className="text-muted text-lg mb-10 max-w-xl">
          دور على أي فيلم نفسك فيه، أو اكتشف جديد السينما العالمية
        </p>
        <div className="w-full max-w-2xl relative">
          <Search 
            value={rawQuery}        // ✅ input shows raw (instant feedback)
            onChange={handleInputChange} 
          />      
        </div>
      </div>     

      <div className="w-full flex justify-center">
        <AnimatePresence mode="wait">
          {debouncedQuery.trim().length <= 2 ? ( // ✅ use debouncedQuery here
            <motion.div
              key="prompt"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="w-full"
            >
              <SearchPrompt />
            </motion.div>
          ) : (
            <motion.div
              key="layout"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="w-full"
            >
              <DiscoverLayout 
                searchTerm={debouncedQuery}  // ✅ pass debounced, not raw
                onReset={() => setRawQuery("")} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
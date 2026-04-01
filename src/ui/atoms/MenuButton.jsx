export const MenuButton = ({ isOpen, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="sm:hidden relative size-9 flex justify-center items-center rounded-lg border border-border bg-surface text-white hover:bg-neutral-700 transition-all"
  >
    {isOpen ? (
      <svg className="size-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path d="M18 6 6 18M6 6l12 12" />
      </svg>
    ) : (
      <svg className="size-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <line x1="3" x2="21" y1="6" y2="6" /><line x1="3" x2="21" y1="12" y2="12" /><line x1="3" x2="21" y1="18" y2="18" />
      </svg>
    )}
  </button>
);
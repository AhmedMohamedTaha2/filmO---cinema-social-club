export const NavLink = ({ href, children, active }) => (
  <a
    href={href}
    className={`text-sm font-medium transition-colors focus:outline-none 
    ${active ? 'text-primary font-extrabold' : 'text-white hover:text-white'}`}
  >
    {children}
  </a>
);
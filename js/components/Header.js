const { Link, useLocation } = ReactRouterDOM;

const Header = () => {
    const { searchQuery, setSearchQuery } = useData();
    const location = useLocation();
    const isHome = location.pathname === '/';

    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
    };

    return (
        <header className="fixed top-0 w-full z-50 bg-[#f9f9f8]/80 dark:bg-[#191c1c]/80 backdrop-blur-md border-b border-outline-variant/10">
            <div className="flex justify-between items-center px-4 md:px-6 py-4 w-full max-w-7xl mx-auto">
                <Link to="/" className="text-xl md:text-2xl font-bold text-[#0f5238] font-['Plus_Jakarta_Sans'] tracking-tight">
                    Brno v parku
                </Link>
                <div className="hidden md:flex flex-1 max-w-md mx-8">
                    <div className="relative w-full">
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
                        <input
                            value={searchQuery}
                            onChange={handleSearchChange}
                            className="w-full bg-surface-container-highest border-none rounded-full py-2 pl-10 pr-4 focus:ring-2 focus:ring-primary-fixed text-sm"
                            placeholder="Hledat akce nebo parky..."
                            type="text"
                        />
                    </div>
                </div>
                <nav className="flex items-center gap-4 md:gap-6">
                    {!isHome && (
                        <Link to="/" className="text-[#0f5238] font-semibold font-['Plus_Jakarta_Sans'] transition-colors text-sm md:text-base">Kalendář akcí</Link>
                    )}
                    {location.pathname !== '/contact' && (
                        <Link to="/contact" className="text-[#0f5238] font-semibold font-['Plus_Jakarta_Sans'] transition-colors text-sm md:text-base">Contact</Link>
                    )}
                    <a className="text-[#0f5238] hover:opacity-80 transition-opacity flex items-center" href="#" target="_blank">
                        <svg className="w-5 h-5 md:w-6 md:h-6 fill-current" viewBox="0 0 24 24">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204 0.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path>
                        </svg>
                    </a>
                </nav>
            </div>
        </header>
    );
};

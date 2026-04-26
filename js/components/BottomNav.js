const { Link, useLocation } = ReactRouterDOM;

const BottomNav = () => {
    const location = useLocation();
    const isHome = location.pathname === '/';

    return (
        <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-3 bg-[#f9f9f8]/80 dark:bg-[#191c1c]/80 backdrop-blur-md rounded-t-[1.5rem] shadow-[0_-4px_40px_rgba(0,33,20,0.06)] border-t border-[#bfc9c1]/15 z-50">
            <Link to="/" className={`flex flex-col items-center justify-center rounded-full px-5 py-1.5 transition-all ${isHome ? 'bg-[#2d6a4f] text-[#ffffff]' : 'text-[#404943]'}`}>
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>calendar_month</span>
                <span className="font-['Be_Vietnam_Pro'] text-[11px] font-medium">Akce</span>
            </Link>
            <Link to="/contact" className={`flex flex-col items-center justify-center rounded-full px-5 py-1.5 transition-all ${!isHome ? 'bg-[#2d6a4f] text-[#ffffff]' : 'text-[#404943]'}`}>
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>info</span>
                <span className="font-['Be_Vietnam_Pro'] text-[11px] font-medium">O nás</span>
            </Link>
        </nav>
    );
};

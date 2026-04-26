const { Link, useLocation } = ReactRouterDOM;

const Footer = () => {
    const location = useLocation();
    
    return (
        <footer className="w-full py-12 bg-[#f3f4f3] dark:bg-[#191c1c] border-t border-[#bfc9c1]/15 mt-10 mt-auto">
            <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-8 max-w-7xl mx-auto gap-8">
                <div className="flex flex-col items-center md:items-start gap-2">
                    <div className="text-[#0f5238] font-bold text-xl font-['Plus_Jakarta_Sans']">Brno v parku</div>
                    <p className="text-[#404943] dark:text-[#bfc9c1] font-['Be_Vietnam_Pro'] text-sm text-center md:text-left">
                        © 2026 Brno v parku.
                    </p>
                </div>
                <div className="flex flex-wrap justify-center gap-6 md:gap-8 items-center">
                    <Link to="/contact" className="text-[#404943] dark:text-[#bfc9c1] hover:text-[#0f5238] dark:hover:text-[#ffffff] transition-colors duration-300 font-['Be_Vietnam_Pro'] text-sm">Contact</Link>
                </div>
            </div>
        </footer>
    );
};

const { useEffect } = React;

const ContactPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <main className="pt-24 md:pt-28 pb-20 max-w-3xl mx-auto px-4 md:px-6">
            <div className="bg-surface-container-lowest rounded-[2rem] p-8 md:p-12 shadow-sm border border-outline-variant/15 text-center">
                <div className="w-20 h-20 mx-auto bg-primary-container text-on-primary-container rounded-full flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-4xl">waving_hand</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight mb-6">O nás</h1>

                <div className="space-y-6 text-on-surface-variant leading-relaxed mb-10">
                    <p className="text-lg">
                        Jsme projekt <strong>Brno v parku</strong>. Naším cílem je přiblížit lidem dění v brněnských parcích a ukázat, že zeleň ve městě není jen místo pro procházku, ale živý prostor plný kultury, sportu a setkávání.
                    </p>
                    <p>
                        Vytváříme ucelený přehled akcí, abyste už nikdy nezmeškali jógu v trávě, letní kino, nebo koncert pod širým nebem.
                    </p>
                </div>

                <div className="border-t border-outline-variant/20 pt-8">
                    <h2 className="text-xl font-bold text-on-surface mb-6">Sledujte nás</h2>
                    <div className="flex justify-center gap-4">
                        <a href="https://instagram.com/brnovparku" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-surface-container-high hover:bg-surface-container-highest rounded-full transition-colors text-primary font-semibold">
                            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204 0.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path>
                            </svg>
                            @brnovparku
                        </a>
                    </div>
                </div>
            </div>
        </main>
    );
};

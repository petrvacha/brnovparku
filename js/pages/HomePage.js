const { useState, useMemo } = React;

const HomePage = () => {
    const { events, parks, tags, loading, searchQuery } = useData();

    const [filterKdy, setFilterKdy] = useState('All'); // 'All', 'Dnes', 'Zítra', 'Tento víkend'
    const [filterPark, setFilterPark] = useState('All');
    const [filterKategorie, setFilterKategorie] = useState('All');

    const filterableTags = tags.filter(t => t.is_filterable);

    const filteredEvents = useMemo(() => {
        let result = [...events];

        // Search
        if (searchQuery.trim().length >= 2) {
            const q = searchQuery.toLowerCase();
            result = result.filter(e => e.title?.toLowerCase().includes(q));
        }

        // Filter KDY
        if (filterKdy !== 'All') {
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);

            const nextDay = new Date(tomorrow);
            nextDay.setDate(nextDay.getDate() + 1);

            result = result.filter(e => {
                if (!e.start_at) return false;
                const eventDate = new Date(e.start_at);

                if (filterKdy === 'Dnes') {
                    return eventDate >= today && eventDate < tomorrow;
                }
                if (filterKdy === 'Zítra') {
                    return eventDate >= tomorrow && eventDate < nextDay;
                }
                if (filterKdy === 'Tento víkend') {
                    // Find next Saturday and Sunday
                    const dayOfWeek = today.getDay(); // 0 is Sunday, 6 is Saturday
                    let daysUntilSat = 6 - dayOfWeek;
                    if (dayOfWeek === 0) daysUntilSat = 6; // If Sunday, next weekend

                    const thisSat = new Date(today);
                    thisSat.setDate(today.getDate() + (dayOfWeek === 6 ? 0 : daysUntilSat));

                    const thisSun = new Date(thisSat);
                    thisSun.setDate(thisSat.getDate() + 1);

                    const endOfSun = new Date(thisSun);
                    endOfSun.setHours(23, 59, 59, 999);

                    return eventDate >= thisSat && eventDate <= endOfSun;
                }
                return true;
            });
        }

        // Filter PARK
        if (filterPark !== 'All') {
            result = result.filter(e => e.park_id === filterPark);
        }

        // Filter KATEGORIE
        if (filterKategorie !== 'All') {
            result = result.filter(e => e.category.includes(filterKategorie));
        }

        return result;
    }, [events, searchQuery, filterKdy, filterPark, filterKategorie]);


    return (
        <main className="pt-24 pb-20 max-w-7xl mx-auto px-4 md:px-6">
            {/* Hero Section */}
            <section className="mb-12 md:mb-16 relative overflow-hidden rounded-3xl min-h-[400px] md:min-h-[450px] flex items-center">
                <div className="absolute inset-0 z-0 bg-surface-variant">
                    <img className="w-full h-full object-cover brightness-[0.85]" src="assets/hero-luzanky.jpg" alt="Lužánky Brno" />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
                </div>
                <div className="relative z-10 px-6 sm:px-10 md:px-16 max-w-4xl text-white">
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight md:leading-[1.1]">Co se dnes děje v parcích v Brně?</h1>
                    <p className="text-base md:text-xl text-white/90 mb-8 font-medium max-w-2xl">
                        Sledujte sportovní a kulturní události v parcích Brna. Od jógy v trávě po koncerty pod hvězdami.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button onClick={() => document.getElementById('events').scrollIntoView({ behavior: 'smooth' })} className="bg-gradient-to-br from-primary to-primary-container text-on-primary px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-primary/20 transition-all text-center">
                            Prozkoumat dnešní akce
                        </button>
                    </div>
                </div>
            </section>

            {/* Filters and Event Grid */}
            <section id="events">
                <div className="flex flex-col md:flex-row justify-between items-baseline mb-8 gap-4 px-2 md:px-0">
                    <h2 className="text-3xl font-extrabold text-on-background tracking-tight">Nadcházející události</h2>
                    <span className="text-on-surface-variant text-sm font-medium">{filteredEvents.length} nalezených akcí</span>
                </div>

                {/* Inline Filters Section */}
                <div className="mb-10 bg-surface-container-low/40 p-4 md:p-6 rounded-3xl border border-outline-variant/10">
                    <div className="flex flex-col lg:flex-row gap-6 md:gap-8 items-start lg:items-center">
                        <div className="flex flex-wrap items-center gap-6">
                            {/* Kdy Filter */}
                            <div className="flex flex-col gap-2 w-full sm:w-auto">
                                <div className="flex justify-between items-center px-1">
                                    <span className="text-[11px] font-bold text-primary uppercase tracking-wider">Kdy</span>
                                </div>
                                <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                                    {['Dnes', 'Zítra', 'Tento víkend'].map(opt => (
                                        <button
                                            key={opt}
                                            onClick={() => setFilterKdy(prev => prev === opt ? 'All' : opt)}
                                            className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm transition-colors ${filterKdy === opt
                                                ? 'bg-primary text-on-primary font-semibold'
                                                : 'border border-outline-variant/30 font-medium hover:border-primary bg-white'
                                                }`}
                                        >
                                            {opt}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="hidden lg:block w-[1px] h-10 bg-outline-variant/20"></div>
                            {/* Park Filter */}
                            <div className="flex flex-col gap-2 w-full sm:w-auto">
                                <div className="flex justify-between items-center px-1">
                                    <span className="text-[11px] font-bold text-primary uppercase tracking-wider">Park</span>
                                </div>
                                <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                                    {parks.map(park => (
                                        <button
                                            key={park.id}
                                            onClick={() => setFilterPark(prev => prev === park.id ? 'All' : park.id)}
                                            className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm transition-colors ${filterPark === park.id
                                                ? 'bg-primary text-on-primary font-semibold'
                                                : 'border border-outline-variant/30 font-medium hover:border-primary bg-white'
                                                }`}
                                        >
                                            {park.name}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="hidden lg:block w-[1px] h-10 bg-outline-variant/20"></div>
                        {/* Kategorie Filter */}
                        <div className="flex flex-col gap-2 flex-1 w-full">
                            <span className="text-[11px] font-bold text-primary uppercase tracking-wider px-1">Kategorie</span>
                            <div className="flex flex-wrap gap-2">
                                {filterableTags.map(tag => (
                                    <button
                                        key={tag.id}
                                        onClick={() => setFilterKategorie(prev => prev === tag.name ? 'All' : tag.name)}
                                        className={`px-4 py-2 rounded-xl text-sm transition-colors ${filterKategorie === tag.name
                                            ? 'bg-primary text-on-primary font-semibold'
                                            : 'border border-outline-variant/30 font-medium hover:border-primary bg-white'
                                            }`}
                                    >
                                        {tag.name}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <span className="material-symbols-outlined animate-spin text-4xl text-primary">autorenew</span>
                    </div>
                ) : filteredEvents.length === 0 ? (
                    <div className="text-center py-20 bg-surface-container-low rounded-3xl">
                        <span className="material-symbols-outlined text-4xl text-on-surface-variant mb-2">event_busy</span>
                        <h3 className="text-xl font-bold text-on-surface mb-1">Žádné akce nenalezeny</h3>
                        <p className="text-on-surface-variant">Zkuste upravit filtry nebo hledaný výraz.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {filteredEvents.map(event => (
                            <EventCard key={event.id} event={event} />
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
};

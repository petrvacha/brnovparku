const { useEffect } = React;
const { useParams, useLocation, Link } = ReactRouterDOM;

const DetailPage = () => {
    const { id } = useParams();
    const location = useLocation();
    const { events, loading } = useData();

    const event = events.find(e => e.id === id);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location]);

    if (loading) {
        return (
            <main className="pt-24 pb-20 max-w-7xl mx-auto px-4 md:px-6 flex justify-center items-center min-h-[50vh]">
                <span className="material-symbols-outlined animate-spin text-4xl text-primary">autorenew</span>
            </main>
        );
    }

    if (!event) {
        return (
            <main className="pt-24 pb-20 max-w-7xl mx-auto px-4 md:px-6 text-center">
                <h1 className="text-3xl font-bold text-on-surface mb-4">Akce nebyla nalezena</h1>
                <Link to="/" className="text-primary hover:underline">Zpět na přehled</Link>
            </main>
        );
    }

    return (
        <main className="pt-24 md:pt-28 pb-12 px-4 md:px-6 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                {/* Left Column: Content */}
                <div className="lg:col-span-8 space-y-8 md:space-y-10">
                    {/* Hero Image */}
                    <div className="relative w-full aspect-video overflow-hidden rounded-xl md:rounded-[4rem_1.5rem_1.5rem_1.5rem] shadow-sm bg-surface-variant">
                        {event.url_picture ? (
                            <img alt={event.title} className="w-full h-full object-cover" src={event.url_picture} />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-on-surface-variant">
                                <span className="material-symbols-outlined text-6xl">park</span>
                            </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                        <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8">
                            {event.category[0] && (
                                <span className="px-3 py-1 md:px-4 md:py-1.5 bg-primary-fixed text-on-primary-fixed text-xs md:text-sm font-semibold rounded-full uppercase tracking-wider mb-2 inline-block">
                                    {event.category[0]}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Title and Summary */}
                    <section>
                        <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-primary tracking-tight leading-tight mb-4 md:mb-6">
                            {event.title}
                        </h1>
                        {event.subtitle && (
                            <p className="text-lg md:text-xl text-on-surface-variant leading-relaxed font-medium">
                                {event.subtitle}
                            </p>
                        )}
                    </section>

                    {/* Description */}
                    <div className="space-y-8 text-on-surface-variant leading-relaxed text-base md:text-lg">
                        {event.description && (
                            <div className="bg-surface-container-low p-6 md:p-8 rounded-xl whitespace-pre-line">
                                <h2 className="text-xl md:text-2xl font-bold text-primary mb-4">O události</h2>
                                {event.description}
                            </div>
                        )}

                        <div className="flex flex-wrap gap-4 mt-6">
                            {event.url && (
                                <a href={event.url} target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-primary text-on-primary rounded-full font-bold hover:bg-primary-container hover:text-on-primary-container transition-colors">
                                    Více informací
                                </a>
                            )}
                            {event.url_second && (
                                <a href={event.url_second} target="_blank" rel="noopener noreferrer" className="px-6 py-3 border border-primary text-primary rounded-full font-bold hover:bg-surface-variant transition-colors">
                                    Další odkaz
                                </a>
                            )}
                        </div>
                    </div>
                </div>

                {/* Right Column: Sidebar */}
                <aside className="lg:col-span-4 space-y-6">
                    {/* Event Info Card */}
                    <div className="bg-surface-container-lowest p-6 md:p-8 rounded-xl shadow-md lg:shadow-[0_4px_40px_rgba(0,33,20,0.06)] border border-outline-variant/15">
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                                    <span className="material-symbols-outlined text-xl md:text-2xl">calendar_today</span>
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Datum</p>
                                    <p className="text-base md:text-lg font-bold text-on-surface">{event.date}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                                    <span className="material-symbols-outlined text-xl md:text-2xl">schedule</span>
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Čas</p>
                                    <p className="text-base md:text-lg font-bold text-on-surface">{event.time}</p>
                                    {event.end_at && (
                                        <p className="text-sm text-on-surface-variant mt-1">Do {new Date(event.end_at).toLocaleTimeString('cs-CZ', { hour: '2-digit', minute: '2-digit' })}</p>
                                    )}
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                                    <span className="material-symbols-outlined text-xl md:text-2xl">park</span>
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Lokalita</p>
                                    <p className="text-base md:text-lg font-bold text-on-surface">{event.parkName}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Map */}
                    {event.park?.url_map && (
                        <div className="rounded-xl overflow-hidden shadow-sm border border-outline-variant/15">
                            <div className="h-40 md:h-48 w-full relative bg-surface-container-high flex items-center justify-center">
                                <span className="material-symbols-outlined text-4xl text-on-surface-variant">map</span>
                            </div>
                            <div className="bg-white p-4">
                                <a href={event.park.url_map} target="_blank" rel="noopener noreferrer" className="text-primary font-bold text-xs md:text-sm flex items-center gap-2 hover:underline">
                                    Otevřít mapu parku
                                    <span className="material-symbols-outlined text-sm">open_in_new</span>
                                </a>
                            </div>
                        </div>
                    )}

                    {/* Tags */}
                    {event.tags && event.tags.length > 0 && (
                        <div className="pt-2 flex flex-wrap gap-2">
                            {event.tags.map(tag => (
                                <span key={tag} className="px-3 py-1.5 bg-surface-container-highest text-on-surface-variant rounded-full text-xs md:text-sm font-medium">#{tag}</span>
                            ))}
                        </div>
                    )}
                </aside>
            </div>
        </main>
    );
};

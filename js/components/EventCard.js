const { Link } = ReactRouterDOM;

const EventCard = ({ event }) => (
    <Link to={`/event/${event.id}`} className="group bg-surface-container-lowest rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 flex flex-col block">
        <div className="relative h-64 overflow-hidden bg-surface-variant">
            {event.url_picture ? (
                <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src={event.url_picture} alt={event.title} />
            ) : (
                <div className="w-full h-full flex items-center justify-center text-on-surface-variant">
                    <span className="material-symbols-outlined text-4xl">park</span>
                </div>
            )}
        </div>
        <div className="p-6 flex flex-col flex-1">
            <div className="flex flex-wrap gap-2 mb-3">
                {event.category.slice(0, 3).map(cat => (
                    <span key={cat} className="text-[10px] uppercase tracking-widest font-bold text-secondary">{cat}</span>
                ))}
            </div>
            <h3 className="text-xl font-bold text-on-surface mb-2 group-hover:text-primary transition-colors">
                {event.title}
            </h3>
            <p className="text-on-surface-variant text-sm line-clamp-2 mb-6">
                {event.subtitle || event.description?.substring(0, 100) + '...'}
            </p>
            <div className="mt-auto space-y-3">
                <div className="flex items-center gap-6 text-xs font-medium text-on-surface-variant">
                    <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-lg text-primary">event</span>
                        {event.date}
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-lg text-primary">schedule</span>
                        {event.time}
                    </div>
                </div>
                <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                    <span className="material-symbols-outlined text-lg">location_on</span>
                    {event.parkName}
                </div>
            </div>
        </div>
    </Link>
);

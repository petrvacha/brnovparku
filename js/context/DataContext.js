const { useState, useEffect } = React;

// --- Supabase Setup ---
const supabaseUrl = 'https://lovwcfvkuujkcccfdruj.supabase.co';
const supabaseKey = 'sb_publishable_TBDKbKL1E0DljN-roa0xUg_b8pEBXke';
const supabase = window.supabase.createClient(supabaseUrl, supabaseKey);

// --- Context ---
const DataContext = React.createContext();

const DataProvider = ({ children }) => {
    const [events, setEvents] = useState([]);
    const [parks, setParks] = useState([]);
    const [tags, setTags] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                // Fetch Parks
                const { data: parksData } = await supabase
                    .from('park')
                    .select('*')
                    .eq('is_active', true);
                setParks(parksData || []);

                // Fetch Tags
                const { data: tagsData } = await supabase
                    .from('tag')
                    .select('*')
                    .eq('is_active', true);
                setTags(tagsData || []);

                // Fetch Events with relations
                const now = new Date().toISOString();
                const { data: eventsData, error } = await supabase
                    .from('event')
                    .select(`
                        *,
                        park (*),
                        event_tag (
                            tag (*)
                        )
                    `)
                    .eq('is_active', true)
                    .gte('end_at', now)
                    .order('end_at', { ascending: true });

                if (error) console.error(error);

                // Map data to match expected structure
                const mappedEvents = (eventsData || []).map(event => ({
                    ...event,
                    date: new Date(event.start_at).toLocaleDateString('cs-CZ', { day: 'numeric', month: 'long', year: 'numeric' }),
                    time: new Date(event.start_at).toLocaleTimeString('cs-CZ', { hour: '2-digit', minute: '2-digit' }),
                    parkName: event.park?.name || 'Neznámý park',
                    tags: event.event_tag?.map(et => et.tag?.name).filter(Boolean) || [],
                    category: event.event_tag?.map(et => et.tag?.name).filter(Boolean) || []
                }));

                setEvents(mappedEvents);
            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return (
        <DataContext.Provider value={{ events, parks, tags, loading, searchQuery, setSearchQuery }}>
            {children}
        </DataContext.Provider>
    );
};

const useData = () => React.useContext(DataContext);

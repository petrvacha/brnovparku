const { createRoot } = ReactDOM;
const { HashRouter, Routes, Route } = ReactRouterDOM;

const App = () => {
    return (
        <DataProvider>
            <div className="min-h-screen flex flex-col">
                <Header />
                <div className="flex-grow">
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/event/:id" element={<DetailPage />} />
                        <Route path="/contact" element={<ContactPage />} />
                    </Routes>
                </div>
                <Footer />
                <BottomNav />
            </div>
        </DataProvider>
    );
};

const root = createRoot(document.getElementById('root'));
root.render(
    <HashRouter>
        <App />
    </HashRouter>
);

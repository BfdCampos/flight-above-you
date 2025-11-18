import React, { useState, useEffect } from 'react';
import { getPosition } from '../services/geolocation';
import { fetchFlights } from '../services/flightService';
import FlightCard from './FlightCard';

const FlightDashboard = () => {
    const [flights, setFlights] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [location, setLocation] = useState(null);
    const [radius, setRadius] = useState(50); // Default 50km

    const handleScan = async () => {
        setLoading(true);
        setError(null);
        try {
            let currentLoc = location;
            if (!currentLoc) {
                currentLoc = await getPosition();
                setLocation(currentLoc);
            }

            const flightData = await fetchFlights(currentLoc.lat, currentLoc.lng, radius);
            setFlights(flightData);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    // Initial scan on mount if location is available (optional, maybe better to wait for user interaction)
    // useEffect(() => { handleScan(); }, []);

    return (
        <div className="w-full max-w-md mx-auto p-4 pb-20">
            <div className="text-center mb-8">
                <h2 className="text-slate-400 text-sm uppercase tracking-widest mb-2">Live Tracker</h2>
                <p className="text-slate-500 text-xs max-w-[250px] mx-auto">
                    Find flights within {radius}km of your location.
                </p>
            </div>

            <div className="flex flex-col gap-4 mb-8">
                <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700/50">
                    <div className="flex justify-between items-center mb-2">
                        <label className="text-xs text-slate-400 uppercase font-bold">Search Radius</label>
                        <span className="text-xs text-blue-400 font-mono">{radius} km</span>
                    </div>
                    <input
                        type="range"
                        min="10"
                        max="200"
                        value={radius}
                        onChange={(e) => setRadius(Number(e.target.value))}
                        className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                </div>

                <button
                    onClick={handleScan}
                    disabled={loading}
                    className="w-full py-4 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-900/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                    {loading ? (
                        <>
                            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Scanning Sky...
                        </>
                    ) : (
                        <>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                            </svg>
                            Find Flights Overhead
                        </>
                    )}
                </button>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-lg text-sm text-center">
                        {error}
                    </div>
                )}
            </div>

            <div className="space-y-4">
                {flights.length > 0 ? (
                    flights.map((flight, index) => (
                        <FlightCard key={index} flight={flight} />
                    ))
                ) : (
                    !loading && !error && (
                        <div className="text-center py-12 opacity-50">
                            <div className="mb-4 text-4xl">✈️</div>
                            <p className="text-slate-500">No flights found nearby.</p>
                            <p className="text-slate-600 text-sm mt-1">Try increasing the radius.</p>
                        </div>
                    )
                )}
            </div>
        </div>
    );
};

export default FlightDashboard;

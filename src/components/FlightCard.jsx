import React from 'react';
import Compass from './Compass';

const FlightCard = ({ flight }) => {
    return (
        <div className="bg-slate-800 rounded-xl p-4 shadow-xl border border-slate-700 flex flex-col hover:border-blue-500/50 transition-all duration-300">
            <div className="flex items-center justify-between">
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold bg-blue-600/20 text-blue-400 px-2 py-0.5 rounded uppercase tracking-wider">
                            {flight.originCountry} <span className="text-slate-500 text-[10px] ml-1">(REG)</span>
                        </span>
                        {flight.callsign && (
                            <h3 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                                {flight.callsign}
                                <span className="text-sm" title={flight.isApproaching ? "Approaching" : "Departing"}>
                                    {flight.isApproaching ? "🛬" : "🛫"}
                                </span>
                            </h3>
                        )}
                    </div>

                    <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm mt-3">
                        <div>
                            <p className="text-slate-500 text-xs uppercase tracking-wider">Status</p>
                            <p className={`${flight.isApproaching ? 'text-emerald-400' : 'text-orange-400'} font-bold`}>
                                {flight.isApproaching ? 'Approaching' : 'Departing'}
                            </p>
                        </div>
                        <div>
                            <p className="text-slate-500 text-xs uppercase tracking-wider">Altitude</p>
                            <p className="text-slate-300 font-mono">{Math.round(flight.altitude)}m</p>
                        </div>
                        <div>
                            <p className="text-slate-500 text-xs uppercase tracking-wider">Speed</p>
                            <p className="text-slate-300 font-mono">{Math.round(flight.velocity * 3.6)} km/h</p>
                        </div>
                        <div>
                            <p className="text-slate-500 text-xs uppercase tracking-wider">Distance</p>
                            <p className="text-emerald-400 font-bold font-mono">{flight.distance.toFixed(1)} km</p>
                        </div>
                    </div>
                </div>

                <div className="ml-4 pl-4 border-l border-slate-700">
                    <Compass direction={flight.direction} bearing={flight.bearing} />
                </div>
            </div>

            {flight.route && (
                <div className="mt-3 pt-3 border-t border-slate-700/50 flex justify-between items-center text-xs">
                    <div className="text-left">
                        <p className="text-slate-500 uppercase tracking-wider mb-0.5">From</p>
                        <p className="text-white font-bold">{flight.route.origin.iata_code || flight.route.origin.icao_code}</p>
                        <p className="text-slate-400 truncate max-w-[100px]">{flight.route.origin.municipality || flight.route.origin.name}</p>
                    </div>
                    <div className="text-slate-600 px-2">✈</div>
                    <div className="text-right">
                        <p className="text-slate-500 uppercase tracking-wider mb-0.5">To</p>
                        <p className="text-white font-bold">{flight.route.destination.iata_code || flight.route.destination.icao_code}</p>
                        <p className="text-slate-400 truncate max-w-[100px]">{flight.route.destination.municipality || flight.route.destination.name}</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default FlightCard;

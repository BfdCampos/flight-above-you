import React from 'react';

const Compass = ({ direction, bearing }) => {
    return (
        <div className="flex flex-col items-center justify-center">
            <div className="relative w-16 h-16 border-4 border-slate-600 rounded-full flex items-center justify-center bg-slate-800 shadow-lg">
                <div className="absolute top-0 text-[8px] font-bold text-slate-400">N</div>
                <div className="absolute bottom-0 text-[8px] font-bold text-slate-400">S</div>
                <div className="absolute left-1 text-[8px] font-bold text-slate-400">W</div>
                <div className="absolute right-1 text-[8px] font-bold text-slate-400">E</div>

                <div
                    className="w-1 h-8 bg-gradient-to-t from-red-500 to-red-400 rounded-full origin-bottom absolute bottom-1/2 transition-transform duration-500 ease-out"
                    style={{ transform: `rotate(${bearing}deg)` }}
                ></div>
                <div className="w-2 h-2 bg-slate-300 rounded-full z-10"></div>
            </div>
            <p className="mt-2 text-sm font-bold text-blue-400">{direction}</p>
            <p className="text-xs text-slate-500">{Math.round(bearing)}°</p>
        </div>
    );
};

export default Compass;

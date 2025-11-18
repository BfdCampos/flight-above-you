import { useState } from 'react'
import FlightDashboard from './components/FlightDashboard'

function App() {
    return (
        <div className="min-h-screen bg-slate-900 text-white">
            <div className="container mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold text-center mb-2 bg-gradient-to-r from-blue-400 to-emerald-400 text-transparent bg-clip-text">
                    Flight Above You
                </h1>
                <FlightDashboard />
            </div>
        </div>
    )
}

export default App

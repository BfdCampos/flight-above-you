const OPENSKY_API_URL = 'https://opensky-network.org/api/states/all';

// Haversine formula to calculate distance between two points
const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Radius of the earth in km
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = R * c; // Distance in km
    return d;
};

const deg2rad = (deg) => {
    return deg * (Math.PI / 180);
};

// Calculate bearing from point A to point B
const calculateBearing = (startLat, startLng, destLat, destLng) => {
    const startLatRad = deg2rad(startLat);
    const startLngRad = deg2rad(startLng);
    const destLatRad = deg2rad(destLat);
    const destLngRad = deg2rad(destLng);

    const y = Math.sin(destLngRad - startLngRad) * Math.cos(destLatRad);
    const x = Math.cos(startLatRad) * Math.sin(destLatRad) -
        Math.sin(startLatRad) * Math.cos(destLatRad) * Math.cos(destLngRad - startLngRad);
    const brng = Math.atan2(y, x);
    const brngDeg = (brng * 180 / Math.PI + 360) % 360; // Normalise to 0-360
    return brngDeg;
};

const getCardinalDirection = (angle) => {
    const directions = ['North', 'North East', 'East', 'South East', 'South', 'South West', 'West', 'North West'];
    const index = Math.round(((angle %= 360) < 0 ? angle + 360 : angle) / 45) % 8;
    return directions[index];
};

export const fetchFlights = async (lat, lng, radiusKm = 50) => {
    // Calculate bounding box (approximate)
    // 1 deg lat ~= 111km
    // 1 deg long ~= 111km * cos(lat)
    const latDelta = radiusKm / 111;
    const lngDelta = radiusKm / (111 * Math.cos(deg2rad(lat)));

    const lamin = lat - latDelta;
    const lomin = lng - lngDelta;
    const lamax = lat + latDelta;
    const lomax = lng + lngDelta;

    try {
        const response = await fetch(`${OPENSKY_API_URL}?lamin=${lamin}&lomin=${lomin}&lamax=${lamax}&lomax=${lomax}`);
        if (!response.ok) {
            throw new Error('Failed to fetch flight data');
        }
        const data = await response.json();

        if (!data.states) return [];

        const flights = data.states.map(state => {
            const flightLat = state[6];
            const flightLng = state[5];
            const distance = calculateDistance(lat, lng, flightLat, flightLng);
            const bearing = calculateBearing(lat, lng, flightLat, flightLng);
            const direction = getCardinalDirection(bearing);

            let angleDiff = Math.abs(bearing - state[10]);
            if (angleDiff > 180) angleDiff = 360 - angleDiff;

            const isApproaching = angleDiff > 90;

            return {
                callsign: state[1].trim(),
                originCountry: state[2],
                longitude: flightLng,
                latitude: flightLat,
                altitude: state[7], // barometric altitude
                onGround: state[8],
                velocity: state[9],
                trueTrack: state[10],
                distance: distance,
                bearing: bearing,
                direction: direction,
                isApproaching: isApproaching
            };
        }).filter(flight => !flight.onGround); // Filter out planes on the ground

        // Sort by distance
        flights.sort((a, b) => a.distance - b.distance);

        // Fetch route data for the top 5 closest flights to avoid rate limits/spam
        const topFlights = flights.slice(0, 5);
        const routePromises = topFlights.map(async (flight) => {
            if (!flight.callsign) return flight;
            try {
                // Using adsbdb.com for free route data
                const routeRes = await fetch(`https://api.adsbdb.com/v0/callsign/${flight.callsign}`);
                if (routeRes.ok) {
                    const routeData = await routeRes.json();
                    if (routeData.response && routeData.response.flightroute) {
                        flight.route = routeData.response.flightroute;
                    }
                }
            } catch (e) {
                console.warn(`Failed to fetch route for ${flight.callsign}`, e);
            }
            return flight;
        });

        await Promise.all(routePromises);

        return flights;
    } catch (error) {
        console.error("Error fetching flights:", error);
        throw error;
    }
};

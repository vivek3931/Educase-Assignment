const pool = require('../config/db');

// Haversine formula to calculate distance in km
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Radius of the Earth in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
        Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c; // Distance in km
}

const addSchool = async (req, res) => {
    try {
        const { name, address, latitude, longitude } = req.body;

        // Validation
        if (!name || typeof name !== 'string' || name.trim() === '') {
            return res.status(400).json({ error: 'Invalid or missing name' });
        }
        if (!address || typeof address !== 'string' || address.trim() === '') {
            return res.status(400).json({ error: 'Invalid or missing address' });
        }
        if (latitude === undefined || typeof latitude !== 'number' || isNaN(latitude)) {
            return res.status(400).json({ error: 'Invalid or missing latitude (must be a number)' });
        }
        if (longitude === undefined || typeof longitude !== 'number' || isNaN(longitude)) {
            return res.status(400).json({ error: 'Invalid or missing longitude (must be a number)' });
        }

        const query = 'INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)';
        const [result] = await pool.execute(query, [name, address, latitude, longitude]);

        res.status(201).json({ 
            message: 'School added successfully', 
            schoolId: result.insertId 
        });
    } catch (error) {
        console.error('Error adding school:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const listSchools = async (req, res) => {
    try {
        const { latitude, longitude } = req.query;

        // Validation for user coordinates
        const userLat = parseFloat(latitude);
        const userLon = parseFloat(longitude);

        if (isNaN(userLat) || isNaN(userLon)) {
            return res.status(400).json({ error: 'Valid latitude and longitude are required in query parameters' });
        }

        const [schools] = await pool.execute('SELECT * FROM schools');

        // Calculate distance and sort
        const sortedSchools = schools.map(school => {
            const distance = calculateDistance(userLat, userLon, school.latitude, school.longitude);
            return { ...school, distance };
        }).sort((a, b) => a.distance - b.distance);

        res.status(200).json(sortedSchools);
    } catch (error) {
        console.error('Error listing schools:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

module.exports = {
    addSchool,
    listSchools
};
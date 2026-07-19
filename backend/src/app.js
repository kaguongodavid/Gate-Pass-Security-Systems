const express = require('express');
const cors = require('cors');
require('dotenv').config();

const visitorRoutes = require('./routes/visitors');
const staffRoutes = require('./routes/staff');
const vehicleRoutes = require('./routes/vehicles');

const app = express();

app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.get('/', (req, res) => {
    res.json({ project: 'Gatepass Security API', status: 'running' });
});

app.use('/api/visitors', visitorRoutes);
app.use('/api/staff', staffRoutes);
app.use('/api/vehicles', vehicleRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Gatepass API running on port ${PORT}`);
});
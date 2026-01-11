const express = require('express');
const app = express();
const cors = require('cors');
require('dotenv').config();
const connectionDB = require('./db');


// Enable CORS for all origins
app.use(cors());

// If you want to restrict to only your frontend:
app.use(cors({
  origin: 'http://127.0.0.1:5500' // frontend URL
}));


//connect to database
connectionDB();

app.use(express.json());// this allow backend to read json data from frontend
const port = 3000;

//import user routes
const userRoutes = require('./routes/userRoutes');
//import salon routes
const salonRoutes = require('./routes/saloonRoutes');
//import service routes
const serviceRoutes = require('./routes/serviceRoutes');
//import booking routes
const bookingRoutes = require('./routes/bookingRoutes');
//use booking routes
app.use('/api/bookings', bookingRoutes);


//use service routes
app.use('/api/services', serviceRoutes);
//use user routes
app.use('/api/users', userRoutes);
//use salon routes
app.use('/api/salons', salonRoutes);
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
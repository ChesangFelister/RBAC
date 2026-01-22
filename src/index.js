const express = require('express');
const dotenv = require('dotenv');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
dotenv.config();
const dbConnect = require('./config/dbConnect');
dbConnect();
const app = express();

//middleware to parse JSON bodies
app.use(express.json());

//Route imports
app.use('/api/auth',authRoutes); 
app.use('/api/users',userRoutes);

//start server
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

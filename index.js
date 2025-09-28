const express = require('express');
const app = express();
const sequelize = require('./utils/dbConnection');
const studentRoutes = require('./routes/studentRoutes');

app.use(express.json());
app.use('/api', studentRoutes);


sequelize.sync()
    .then(() => {
        app.listen(3000, () => {
            console.log('Server running on http://localhost:3000');
            console.log('Students table ready');
        });
    })
    .catch(err => console.error('Error syncing database:', err));

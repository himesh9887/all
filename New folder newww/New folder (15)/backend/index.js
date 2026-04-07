const express = require('express');
const { connect } = require('./src/config/db');
const cors = require('cors');
const router = require('./src/routes/router');

const app = express();
app.use(express.json());
app.use(cors());


app.use('/api', router);

connect();


const Port = 5000;
app.listen(Port, () => {
    console.log(`Server running on port ${Port}`);
});

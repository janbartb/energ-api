// Bring in the express server and create application
const express = require('express');
const app = express();
const path = require('path');
const seizoenRouter = require('./routers/seizoenRouter')();
const voorschotRouter = require('./routers/voorschotRouter')();
let errorHelpers = require('./helpers/errorHelpers');
let cors = require('cors');

console.log('dirName = ' + __dirname);

// Use the Router object
const router = express.Router();

// Configure middleware to support JSON data parsing in request object
//app.use(express.json());
app.use(express.json({limit: '50mb'}));
app.use(express.urlencoded({limit: '50mb'}));

// Configure CORS
app.use(cors());

app.use(express.static('./energie/browser'));

app.set('view engine', 'pug');

// Configure router so all routes are prefixed with /energapi
app.use('/energapi', router);

// Configure seizoenRouter : /seizoenen
router.use('/seizoenen', seizoenRouter);
// Configure voorschotRouter : /voorschotten
router.use('/voorschotten', voorschotRouter);

// Configure exception logger to console
app.use(errorHelpers.logErrorsToConsole);
// Configure exception logger to file
app.use(errorHelpers.logErrorsToFile);
// Configure client error handler
app.use(errorHelpers.clientErrorHandler);
// Configure catch-all exception middleware last
app.use(errorHelpers.errorHandler);

router.get('/', (req, res) => {
    res.status(200).json({
        "status": 200,
        "statusText": "OK",
        "message": "Welcome! The ENERGIE API is up and running.",
        "data": {}
    });
});

app.get('/', (req, res) => {
    res.sendFile('index.html',{root: __dirname})
});

// make sure all unknown routes are redirected to the index.html page
app.use((req, res, next) => {
    res.status(404).sendFile('index.html',{root: __dirname + '\\energie\\browser'})
})

// Create server and listen on port 8080
var server = app.listen(8080, () => {
    console.log('Node server is running on http://localhost:8080...');
});

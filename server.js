//building my first CRUD app

// Importing the Express framework & swagger for the UI
const express = require("express");
const swagger_UI = require("swagger-ui-express")
//const openapi = require("./openai.json")

// Create an Express application
const app = express();

// Define the port number
const port = 3000;

//express uses this to parse JSON bodies
app.use(express.json());

const tasks_todo = [
    {'id':1, 'work' : 'buy groceries', 'status' : 'completed'},
    {'id':2, 'work' : 'cleanup kitchen', 'status' : 'in progress'},
    {'id':3, 'work' : 'fix balcony light', 'status' : 'pending'},
    {'id':4, 'work' : 'visit grandma', 'status' : 'completed'},
];

const tasks = tasks_todo.map((task) => ({...task} ))

function resetAll(){
    tasks.length = 0;
    tasks.push(...tasks.map((task)=> ({...task})))
};

//app.use('/docs', swaggerUi.serve, swaggerUi.setup(openapi));

//app.get('/', (req, res) => {
//  res.send('Hello World!');
//});

app.get('/', (req, res) => {
  res.json({
    name: 'Tasks API',
    version: '1.0',
    endpoints: ['/tasks', '/status', '/resetAll'],
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});


// ---------------------------------------------------------------------------
// Stage 0 — start the server
// ---------------------------------------------------------------------------
app.listen(port, () => {
  console.log(`CRUD API listening on port ${port}`);
});
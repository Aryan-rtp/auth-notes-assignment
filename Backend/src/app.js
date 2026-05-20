const express = require('express');
const app = express();
const auth_routes = require('./routes/auth.routes');
const home_routes = require('./routes/home.routes');
const noteRoutes = require("./routes/note.routes");
const connectTOdb = require('./db/db');
const cookies = require('cookie-parser');
const path = require("path");
connectTOdb();

app.use(express.json());
app.use(cookies());
app.use(express.static(path.join(__dirname, '../public')));

app.use("/api/v1/notes", noteRoutes);
app.use('/api/auth', auth_routes);
app.use('/api/', home_routes);
module.exports=app;
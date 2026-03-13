require('dotenv').config();
 
const express = require('express');
const app = express();
 
app.use(express.json());
 
const notesRoutes = require('./routes/notes');
 
app.use((req, res, next) => {
    console.log(req.path, req.method);
    next();
});
 
app.get('/', (req, res) => {
    res.send('Hello, world!');
});
 
app.use('/api/notes', notesRoutes); 
 
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log('Server is running on port', PORT);
});
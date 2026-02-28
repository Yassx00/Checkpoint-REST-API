const express = require('express');
const dotenv = require('dotenv');
const connectDb = require('./connect');

dotenv.config();

const app = express(); 
const PORT = process.env.PORT || 3000;
connectDb();
app.use(express.json());
app.use("/users", require("./routes/users"));

app.get('/', (req, res) => {
    res.send('Hello World!');
}); 
  
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
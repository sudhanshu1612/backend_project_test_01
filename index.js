const express = require('express');  //require ka kaam hai import krna
const app = express();

require('dotenv').config(); //environment variables ko load krne ke liye
const PORT = process.env.PORT || 3000; //port number set kr rha hai  

//const Info=require("./model/info");
app.use(express.json());

//import routes for todo api
const Routes = require('./routes/route');
//path pr kya action perform krna chahte ho
app.use("/api/", Routes);

app.get("/", (req, res) => {
    res.send(`<h1> this is homepage </h1>`);
})

const dbConnect = require("./config/database");
dbConnect();

//start server
app.listen(PORT, () => {
    console.log(`server started at port ${PORT}`);
})
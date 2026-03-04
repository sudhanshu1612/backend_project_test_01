//ye file aplication aur db me connection establish kar rha hai
const mongoose = require('mongoose');

require('dotenv').config();  //jo bhi environment variables hai unko load krne ke liye
//.env package se yaha import kr rha hai

//function to connect to MongoDB database
const dbConnect = () => {
    mongoose.connect(process.env.MONGODB_URI)  //connecting to the database using the URL from environment variables
        .then(() => {
            console.log("Connected to MongoDB database successfully");
        })
        .catch((error) => {
            console.error("Error connecting to MongoDB database:", error);
            process.exit(1); //exit the process with an error code if connection fails
        });
}

module.exports = dbConnect; //exporting the function to use in other files

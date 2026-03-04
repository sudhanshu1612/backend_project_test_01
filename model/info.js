// require("mongoosee");

const mongoose = require('mongoose');

const info = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            maxLength: 50 //title field is required
        },
        email: {
            type: String,
            required: true,
            maxLength: 500 //description field is required
        },
        createdAt: {
            type: Date,
            required: true,
            default: Date.now //default value is current date and time
        },
        updatedAt: {
            type: Date,
            required: true,
            default: Date.now(), //default value is current date and time
        }
    }
);

module.exports = mongoose.model('info', info);
const { type } = require('@testing-library/user-event/dist/type');
const mongoose = require('mongoose');
const { Schema } = mongoose;

const BedsSchema = new Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user'
    },
    available_beds:{
        type: String,
        required: true
    }
});

module.exports = mongoose.model('bed', BedsSchema);
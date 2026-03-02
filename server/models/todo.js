const mongoose = require('mongoose');

const TodoSchema = new mongoose.Schema({
    content:{
        type: String,
        required: true
    },
    completed:{
        type: Boolean,
        required: true,
        default: false
    },
    createdAt: {
        type: Date,
        required: true,
        default: Date.now
    },
    deletedAt: {
        type: Date,
        default: null
    }
});

const Todo = mongoose.model('todos', TodoSchema);

module.exports = Todo;
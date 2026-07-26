import mongoose from "mongoose";

const CounterSchema = new mongoose.Schema({

    year: Number,

    sequence: {
        type: Number,
        default: 1,
    },

});

export default mongoose.models.Counter ||
mongoose.model("Counter", CounterSchema);
import mongoose from "mongoose";

const LoadsSchema = new mongoose.Schema({
    id: { type: int, required: true, unique: true },
    power: [{ type: int, required: true }],
    priority: [{ type: int, required: true}],
    status: [{ type: Boolean, required: true}]
});

export const SpecModel = mongoose.model("loads", LoadsSchema);
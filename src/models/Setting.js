import mongoose from "mongoose";

const SettingSchema = new mongoose.Schema({

    societyName: String,

    registrationNumber: String,

    address: String,

    phone: String,

    email: String,

    logo: String,

    stamp: String,

    signature: String,

}, {
    timestamps: true,
});

export default mongoose.models.Setting ||
mongoose.model("Setting", SettingSchema);
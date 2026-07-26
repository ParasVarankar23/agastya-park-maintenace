import mongoose from "mongoose";

const ReceiptSchema = new mongoose.Schema({

    receiptNo: {
        type: String,
        unique: true,
    },

    year: Number,

    sequence: Number,

    memberName: String,

    flatNo: String,

    mobile: String,

    email: String,

    paymentFor: String,

    maintenanceMonth: String,

    amount: Number,

    amountWords: String,

    paymentMode: String,

    transactionId: String,

    chequeNo: String,

    remarks: String,

    pdfUrl: String,

    emailStatus: {
        type: Boolean,
        default: false,
    },

}, {
    timestamps: true,
});

export default mongoose.models.Receipt ||
mongoose.model("Receipt", ReceiptSchema);
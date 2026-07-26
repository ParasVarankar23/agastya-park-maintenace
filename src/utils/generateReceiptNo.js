import Counter from "@/models/Counter";

export async function generateReceiptNo() {

    const year = new Date().getFullYear();

    let counter = await Counter.findOne({ year });

    if (!counter) {

        counter = await Counter.create({
            year,
            sequence: 1,
        });

    } else {

        counter.sequence += 1;
        await counter.save();

    }

    const receiptNo =
        `${year}${String(counter.sequence).padStart(6, "0")}`;

    return {
        receiptNo,
        year,
        sequence: counter.sequence,
    };

}
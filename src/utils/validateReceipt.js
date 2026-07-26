export function validateReceipt(data) {

    const errors = [];

    if (!data.memberName?.trim()) {
        errors.push("Member Name is required.");
    }

    if (!data.flatNo?.trim()) {
        errors.push("Flat Number is required.");
    }

    if (!data.paymentFor?.trim()) {
        errors.push("Payment For is required.");
    }

    if (!data.maintenanceMonth?.trim()) {
        errors.push("Maintenance Month is required.");
    }

    if (!data.amount || Number(data.amount) <= 0) {
        errors.push("Amount must be greater than zero.");
    }

    if (!data.paymentMode?.trim()) {
        errors.push("Payment Mode is required.");
    }

    if (
        data.email &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)
    ) {
        errors.push("Invalid Email.");
    }

    if (
        data.mobile &&
        !/^[6-9]\d{9}$/.test(data.mobile)
    ) {
        errors.push("Invalid Mobile Number.");
    }

    return {

        isValid: errors.length === 0,

        errors,

    };

}
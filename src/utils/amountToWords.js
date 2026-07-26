import { toWords } from "number-to-words";

export function amountToWords(amount) {

    return (
        toWords(amount)
            .replace(/\b\w/g, c => c.toUpperCase()) +
        " Rupees Only"
    );

}
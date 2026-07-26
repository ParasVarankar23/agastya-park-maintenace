"use client";

import { useRef, useState } from "react";
import {
  FaBuilding,
  FaCalendarAlt,
  FaMoneyBillWave,
  FaUser,
  FaHome,
  FaQrcode,
  FaSignature,
} from "react-icons/fa";
import { formatDate } from "@/utils/dateFormatter";
import { downloadReceiptAsPdf } from "@/utils/downloadReceiptPdf";
import toast from "react-hot-toast";

export default function ReceiptPreview({ receipt }) {
  const previewRef = useRef(null);
  const [downloading, setDownloading] = useState(false);

  async function handleDownload() {
    if (!previewRef.current) return;

    try {
      setDownloading(true);
      await downloadReceiptAsPdf(
        previewRef.current,
        `receipt-${receipt.receiptNo || "preview"}`
      );
      toast.success("Receipt PDF generated successfully.");
    } catch (error) {
      console.error(error);
      toast.error("Failed to generate PDF.");
    } finally {
      setDownloading(false);
    }
  }

  if (!receipt) {
    return (
      <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center shadow-lg">
        <h2 className="text-2xl font-bold text-gray-700">
          Receipt Preview
        </h2>

        <p className="mt-4 text-gray-500">
          Fill the receipt form to preview the receipt.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={previewRef}
      className="rounded-xl bg-white shadow-xl border border-gray-200 overflow-hidden"
    >

      <div className="bg-blue-700 text-white text-center py-6">

        <FaBuilding
          size={40}
          className="mx-auto mb-3"
        />

        <h1 className="text-2xl font-bold">
          Agastya Park Co-operative Housing Society Ltd.
        </h1>

        <p className="text-sm mt-2">
          Devad, Panvel, Raigad - 410206
        </p>

      </div>

      <div className="p-8">

        <div className="flex justify-between mb-8">

          <div>

            <h3 className="font-semibold text-gray-500">
              Receipt No
            </h3>

            <p className="font-bold text-lg">
              {receipt.receiptNo || "Auto Generated"}
            </p>

          </div>

          <div className="text-right">

            <h3 className="font-semibold text-gray-500">
              Date
            </h3>

            <p className="font-bold">
              {formatDate(new Date())}
            </p>

          </div>

        </div>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="flex gap-3">

            <FaUser className="mt-1 text-blue-600" />

            <div>

              <h4 className="font-semibold text-gray-500">
                Member Name
              </h4>

              <p>{receipt.memberName}</p>

            </div>

          </div>

          <div className="flex gap-3">

            <FaHome className="mt-1 text-blue-600" />

            <div>

              <h4 className="font-semibold text-gray-500">
                Flat Number
              </h4>

              <p>{receipt.flatNo}</p>

            </div>

          </div>

          <div className="flex gap-3">

            <FaCalendarAlt className="mt-1 text-blue-600" />

            <div>

              <h4 className="font-semibold text-gray-500">
                Maintenance Month
              </h4>

              <p>{receipt.maintenanceMonth}</p>

            </div>

          </div>

          <div className="flex gap-3">

            <FaMoneyBillWave className="mt-1 text-green-600" />

            <div>

              <h4 className="font-semibold text-gray-500">
                Amount
              </h4>

              <p className="font-bold text-green-600">
                ₹ {receipt.amount}
              </p>

            </div>

          </div>

        </div>

        <div className="mt-8 rounded-lg bg-gray-100 p-5">

          <h3 className="font-semibold mb-2">
            Amount In Words
          </h3>

          <p>
            {receipt.amountWords || "-"}
          </p>

        </div>

        {receipt.pdfUrl ? (
          <div className="mt-6 flex justify-end">
            <a
              href={receipt.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-blue-600 px-5 py-3 text-white font-semibold transition hover:bg-blue-700"
            >
              Download PDF
            </a>
          </div>
        ) : null}

        <div className="mt-6 flex justify-end" data-html2canvas-ignore="true">
          <button
            type="button"
            onClick={handleDownload}
            disabled={downloading}
            className="rounded-lg bg-slate-800 px-5 py-3 text-white font-semibold transition hover:bg-slate-900 disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {downloading ? "Preparing PDF..." : "Download Rendered PDF"}
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-8">

          <div>

            <h3 className="font-semibold mb-3">
              Payment Details
            </h3>

            <table className="w-full">

              <tbody>

                <tr>

                  <td className="py-2 font-medium">
                    Payment For
                  </td>

                  <td>{receipt.paymentFor}</td>

                </tr>

                <tr>

                  <td className="py-2 font-medium">
                    Payment Mode
                  </td>

                  <td>{receipt.paymentMode}</td>

                </tr>

                <tr>

                  <td className="py-2 font-medium">
                    Transaction ID
                  </td>

                  <td>
                    {receipt.transactionId || "-"}
                  </td>

                </tr>

                <tr>

                  <td className="py-2 font-medium">
                    Cheque No
                  </td>

                  <td>
                    {receipt.chequeNo || "-"}
                  </td>

                </tr>

              </tbody>

            </table>

          </div>

          <div className="flex flex-col items-center justify-center">

            <FaQrcode
              size={120}
              className="text-gray-400"
            />

            <p className="mt-3 text-sm text-gray-500">
              QR Code
            </p>

          </div>

        </div>

        <div className="mt-10">

          <h3 className="font-semibold mb-2">
            Remarks
          </h3>

          <div className="rounded-lg bg-gray-100 p-4 min-h-[70px]">

            {receipt.remarks || "No Remarks"}

          </div>

        </div>

        <div className="grid md:grid-cols-2 gap-12 mt-14">

          <div className="text-center">

            <FaSignature
              size={40}
              className="mx-auto mb-2 text-gray-500"
            />

            <div className="border-t pt-2">

              Paras Varankar

            </div>

            <p className="mt-1 text-sm text-gray-500">
              Secretary Signature
            </p>

          </div>

          <div className="text-center">

            <div className="w-28 h-28 overflow-hidden rounded-full border-2 border-dashed mx-auto">

              <img
                src="/stamp.jpeg"
                alt="Society Stamp"
                className="h-full w-full object-cover"
              />

            </div>

            <p className="mt-2 text-sm text-gray-500">Society Stamp</p>

          </div>

        </div>

      </div>

    </div>
  );
}
"use client";

import { useRef, useState } from "react";
import {
  FaBuilding,
  FaCalendarAlt,
  FaFileInvoice,
  FaHome,
  FaMoneyBillWave,
  FaPhone,
  FaEnvelope,
  FaUser,
  FaQrcode,
  FaDownload,
  FaPrint,
} from "react-icons/fa";
import { downloadReceiptAsPdf } from "@/utils/downloadReceiptPdf";
import toast from "react-hot-toast";

export default function ReceiptCard({ receipt }) {
  const cardRef = useRef(null);
  const [downloading, setDownloading] = useState(false);

  async function handleDownload() {
    if (!cardRef.current) return;

    try {
      setDownloading(true);
      await downloadReceiptAsPdf(
        cardRef.current,
        `receipt-${receipt.receiptNo}`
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
      <div className="rounded-xl bg-white p-10 text-center shadow-lg">
        <h2 className="text-2xl font-bold text-gray-700">
          Receipt Not Available
        </h2>

        <p className="mt-3 text-gray-500">
          Please select a receipt.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={cardRef}
      className="mx-auto max-w-4xl rounded-xl border border-gray-300 bg-white shadow-xl"
    >

      {/* Header */}

      <div className="border-b p-8">

        <div className="flex flex-col items-center">

          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-100">

            <FaBuilding
              size={40}
              className="text-blue-700"
            />

          </div>

          <h1 className="mt-4 text-3xl font-bold text-slate-800 text-center">
            Agastya Park Co-operative Housing Society Ltd.
          </h1>

          <p className="mt-2 text-gray-600">
            Devad, Panvel, Raigad - 410206
          </p>

          <div className="mt-3 flex flex-wrap justify-center gap-6 text-sm text-gray-600">

            <div className="flex items-center gap-2">

              <FaPhone />

              +91 XXXXXXXXXX

            </div>

            <div className="flex items-center gap-2">

              <FaEnvelope />

              society@email.com

            </div>

          </div>

        </div>

      </div>

      {/* Receipt Title */}

      <div className="bg-blue-700 py-4 text-center text-white">

        <h2 className="text-2xl font-bold">

          MAINTENANCE RECEIPT

        </h2>

      </div>

      {/* Receipt Details */}

      <div className="grid gap-8 p-8 md:grid-cols-2">

        <div>

          <div className="mb-5 flex items-center gap-3">

            <FaFileInvoice className="text-blue-600" />

            <div>

              <h4 className="font-semibold text-gray-500">
                Receipt Number
              </h4>

              <p className="font-bold">
                {receipt.receiptNo}
              </p>

            </div>

          </div>

          <div className="mb-5 flex items-center gap-3">

            <FaUser className="text-blue-600" />

            <div>

              <h4 className="font-semibold text-gray-500">
                Member Name
              </h4>

              <p>{receipt.memberName}</p>

            </div>

          </div>

          <div className="mb-5 flex items-center gap-3">

            <FaHome className="text-blue-600" />

            <div>

              <h4 className="font-semibold text-gray-500">
                Flat Number
              </h4>

              <p>{receipt.flatNo}</p>

            </div>

          </div>

          <div className="mb-5 flex items-center gap-3">

            <FaCalendarAlt className="text-blue-600" />

            <div>

              <h4 className="font-semibold text-gray-500">
                Maintenance Month
              </h4>

              <p>{receipt.maintenanceMonth}</p>

            </div>

          </div>

        </div>

        <div>

          <div className="mb-5">

            <h4 className="font-semibold text-gray-500">

              Payment For

            </h4>

            <p>{receipt.paymentFor}</p>

          </div>

          <div className="mb-5">

            <h4 className="font-semibold text-gray-500">

              Payment Mode

            </h4>

            <p>{receipt.paymentMode}</p>

          </div>

          <div className="mb-5">

            <h4 className="font-semibold text-gray-500">

              Transaction ID

            </h4>

            <p>{receipt.transactionId || "-"}</p>

          </div>

          <div>

            <h4 className="font-semibold text-gray-500">

              Cheque Number

            </h4>

            <p>{receipt.chequeNo || "-"}</p>

          </div>

        </div>

      </div>

      {/* Amount */}

      <div className="mx-8 rounded-xl bg-green-50 p-6">

        <div className="flex items-center gap-3">

          <FaMoneyBillWave
            size={28}
            className="text-green-600"
          />

          <div>

            <h3 className="text-lg font-semibold">

              Amount Paid

            </h3>

            <p className="text-3xl font-bold text-green-700">

              ₹ {receipt.amount}

            </p>

          </div>

        </div>

      </div>

      {/* Amount in Words */}

      <div className="mx-8 mt-6 rounded-lg border bg-gray-50 p-5">

        <h3 className="mb-2 font-semibold">

          Amount In Words

        </h3>

        <p>

          {receipt.amountWords}

        </p>

      </div>

      {/* Remarks */}

      <div className="mx-8 mt-6">

        <h3 className="font-semibold">

          Remarks

        </h3>

        <div className="mt-2 rounded-lg border bg-gray-50 p-4">

          {receipt.remarks || "No Remarks"}

        </div>

      </div>

      {/* QR + Stamp */}

      <div className="grid gap-8 p-8 md:grid-cols-3">

        <div className="flex flex-col items-center">

          <FaQrcode
            size={100}
            className="text-gray-400"
          />

          <p className="mt-3 text-gray-500">

            QR Code

          </p>

        </div>

        <div className="flex flex-col items-center justify-end">

          <div className="w-36 border-t pt-2 text-center">

            Paras Varankar

          </div>

          <p className="mt-2 text-sm text-gray-500">
            Secretary Signature
          </p>

        </div>

        <div className="flex flex-col items-center">

          <div className="h-32 w-32 overflow-hidden rounded-full border-2 border-dashed">

            <img
              src="/stamp.jpeg"
              alt="Society Stamp"
              className="h-full w-full object-cover"
            />

          </div>

          <p className="mt-2 text-sm text-gray-500">Society Stamp</p>

        </div>

      </div>

      {/* Buttons */}

      <div className="flex flex-col gap-4 p-8 md:flex-row" data-html2canvas-ignore="true">

        <button
          type="button"
          onClick={handleDownload}
          disabled={downloading}
          className="flex flex-1 items-center justify-center gap-3 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          <FaDownload />
          {downloading ? "Preparing PDF..." : "Download Rendered PDF"}
        </button>

        {receipt.pdfUrl ? (
          <a
            href={receipt.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-3 rounded-lg bg-slate-800 px-6 py-3 font-semibold text-white transition hover:bg-slate-900"
          >
            <FaDownload />
            Download Uploaded PDF
          </a>
        ) : null}

        <button
          onClick={() => window.print()}
          className="flex flex-1 items-center justify-center gap-3 rounded-lg bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
        >

          <FaPrint />

          Print Receipt

        </button>

      </div>

    </div>
  );
}
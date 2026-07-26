"use client";

import Link from "next/link";
import {
  FaDownload,
  FaEye,
  FaSearch,
} from "react-icons/fa";

export default function ReceiptTable({
  receipts = [],
  search = "",
  setSearch = () => {},
}) {
  const filteredReceipts = receipts.filter((receipt) => {
    const keyword = search.toLowerCase();

    return (
      receipt.memberName?.toLowerCase().includes(keyword) ||
      receipt.flatNo?.toLowerCase().includes(keyword) ||
      receipt.receiptNo?.toLowerCase().includes(keyword)
    );
  });

  return (
    <div className="rounded-xl bg-white shadow-lg border border-gray-200">

      {/* Header */}

      <div className="flex flex-col gap-4 border-b p-6 md:flex-row md:items-center md:justify-between">

        <div>

          <h2 className="text-2xl font-bold text-slate-800">
            Receipt History
          </h2>

          <p className="text-gray-500">
            View all generated maintenance receipts.
          </p>

        </div>

        <div className="relative w-full md:w-80">

          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

          <input
            type="text"
            placeholder="Search Receipt..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-300 py-3 pl-11 pr-4 outline-none transition focus:border-blue-500"
          />

        </div>

      </div>

      {/* Table */}

      <div className="overflow-x-auto">

        <table className="min-w-full">

          <thead className="bg-blue-600 text-white">

            <tr>

              <th className="px-5 py-4 text-left">
                Receipt No
              </th>

              <th className="px-5 py-4 text-left">
                Member
              </th>

              <th className="px-5 py-4 text-left">
                Flat
              </th>

              <th className="px-5 py-4 text-left">
                Month
              </th>

              <th className="px-5 py-4 text-left">
                Amount
              </th>

              <th className="px-5 py-4 text-left">
                Mode
              </th>

              <th className="px-5 py-4 text-left">
                Date
              </th>

              <th className="px-5 py-4 text-center">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {filteredReceipts.length > 0 ? (

              filteredReceipts.map((receipt) => (

                <tr
                  key={receipt._id}
                  className="border-b hover:bg-gray-50 transition"
                >

                  <td className="px-5 py-4 font-semibold">
                    {receipt.receiptNo}
                  </td>

                  <td className="px-5 py-4">
                    {receipt.memberName}
                  </td>

                  <td className="px-5 py-4">
                    {receipt.flatNo}
                  </td>

                  <td className="px-5 py-4">
                    {receipt.maintenanceMonth}
                  </td>

                  <td className="px-5 py-4 font-bold text-green-600">
                    ₹{receipt.amount}
                  </td>

                  <td className="px-5 py-4">
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
                      {receipt.paymentMode}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    {new Date(receipt.createdAt).toLocaleDateString()}
                  </td>

                  <td className="px-5 py-4">

                    <div className="flex justify-center gap-3">

                      <Link
                        href={`/verify/${receipt.receiptNo}`}
                        className="rounded-lg bg-green-500 p-3 text-white transition hover:bg-green-600"
                        title="View Receipt"
                      >
                        <FaEye />
                      </Link>

                      <a
                        href={receipt.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg bg-blue-600 p-3 text-white transition hover:bg-blue-700"
                        title="Download Receipt"
                      >
                        <FaDownload />
                      </a>

                    </div>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan={8}
                  className="py-16 text-center"
                >

                  <h3 className="text-xl font-semibold text-gray-600">
                    No Receipts Found
                  </h3>

                  <p className="mt-2 text-gray-400">
                    Generate your first receipt.
                  </p>

                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

      {/* Footer */}

      <div className="flex items-center justify-between border-t p-5">

        <p className="text-sm text-gray-500">
          Total Records : <strong>{filteredReceipts.length}</strong>
        </p>

        <div className="rounded-lg bg-slate-100 px-4 py-2 text-sm">
          Agastya Park Receipt Management
        </div>

      </div>

    </div>
  );
}
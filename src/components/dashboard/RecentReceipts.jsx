"use client";

import Link from "next/link";

export default function RecentReceipts({

  receipts = []

}) {

  return (

    <div className="rounded-xl bg-white p-6 shadow-lg border border-gray-200">

      <div className="mb-5 flex items-center justify-between">

        <h2 className="text-xl font-bold">
          Recent Receipts
        </h2>

        <Link
          href="/history"
          className="text-blue-600 font-semibold hover:underline"
        >
          View All
        </Link>

      </div>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b">

              <th className="py-3 text-left">Receipt No</th>
              <th className="py-3 text-left">Member</th>
              <th className="py-3 text-left">Flat</th>
              <th className="py-3 text-left">Amount</th>

            </tr>

          </thead>

          <tbody>

            {receipts.length > 0 ? (

              receipts.map((receipt) => (

                <tr
                  key={receipt._id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="py-3">
                    {receipt.receiptNo}
                  </td>

                  <td className="py-3">
                    {receipt.memberName}
                  </td>

                  <td className="py-3">
                    {receipt.flatNo}
                  </td>

                  <td className="py-3 font-semibold text-green-600">
                    ₹{receipt.amount}
                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan="4"
                  className="py-8 text-center text-gray-500"
                >
                  No Receipts Found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>

  );

}
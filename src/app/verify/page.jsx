"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import DashboardLayout from "@/components/layout/DashboardLayout";

export default function VerifyPage() {
  const router = useRouter();
  const [receiptNo, setReceiptNo] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setReceiptNo(e.target.value);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const normalized = receiptNo.trim();
    if (!normalized) {
      toast.error("Please enter a receipt number.");
      return;
    }

    setLoading(true);
    router.push(`/verify/${encodeURIComponent(normalized)}`);
    setLoading(false);
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="rounded-xl bg-white border border-gray-200 p-6 shadow-lg">
          <h1 className="text-3xl font-bold text-slate-800">Verify Receipt</h1>
          <p className="mt-2 text-gray-500">
            Enter a receipt number to verify the receipt details.
          </p>
        </div>

        <div className="rounded-xl bg-white border border-gray-200 p-8 shadow-lg max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Receipt Number
              </label>
              <input
                type="text"
                value={receiptNo}
                onChange={handleChange}
                placeholder="e.g. 2026000001"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-blue-600 px-4 py-3 text-white font-semibold transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              {loading ? "Checking..." : "Verify Receipt"}
            </button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}

"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

import DashboardLayout from "@/components/layout/DashboardLayout";
import ReceiptTable from "@/components/receipt/ReceiptTable";
import Loader from "@/components/common/Loader";

export default function HistoryPage() {
  const [receipts, setReceipts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  useEffect(() => {
    loadReceipts(page);
  }, [page]);

  async function loadReceipts(currentPage = 1) {
    try {
      setLoading(true);

      const { data } = await axios.get(
        `/api/receipt/history?page=${currentPage}&limit=10`
      );

      if (data.success) {
        setReceipts(data.receipts);
        setPage(data.page);
        setPages(data.pages);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Failed to load receipts."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(receiptNo) {
    if (!confirm(`Delete receipt ${receiptNo}?`)) {
      return;
    }

    try {
      const { data } = await axios.delete(
        `/api/receipt/delete/${receiptNo}`
      );

      if (data.success) {
        toast.success(data.message);
        loadReceipts();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Failed to delete receipt."
      );
    }
  }

  if (loading) {
    return (
      <DashboardLayout>
        <Loader />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">

        {/* Header */}

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-lg">

          <h1 className="text-3xl font-bold text-slate-800">
            Receipt History
          </h1>

          <p className="mt-2 text-gray-500">
            View, verify and download maintenance receipts.
          </p>

        </div>

        {/* Table */}

        <ReceiptTable
          receipts={receipts}
          search={search}
          setSearch={setSearch}
          page={page}
          pages={pages}
          onChangePage={setPage}
          onDelete={handleDelete}
        />

      </div>
    </DashboardLayout>
  );
}
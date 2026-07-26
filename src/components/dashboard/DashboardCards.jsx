"use client";

import Card from "@/components/common/Card";
import {
  FaFileInvoice,
  FaMoneyBillWave,
  FaWallet,
  FaUsers,
} from "react-icons/fa";

export default function DashboardCards({
  totalReceipts = 0,
  todayCollection = 0,
  totalCollection = 0,
  totalMembers = 38,
}) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

      <Card
        title="Total Receipts"
        value={totalReceipts}
        icon={<FaFileInvoice />}
        color="bg-blue-600"
      />

      <Card
        title="Today's Collection"
        value={`₹${todayCollection}`}
        icon={<FaMoneyBillWave />}
        color="bg-green-600"
      />

      <Card
        title="Total Collection"
        value={`₹${totalCollection}`}
        icon={<FaWallet />}
        color="bg-purple-600"
      />

      <Card
        title="Total Members"
        value={totalMembers}
        icon={<FaUsers />}
        color="bg-orange-500"
      />

    </div>
  );
}
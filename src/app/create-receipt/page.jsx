"use client";

import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import ReceiptForm from "@/components/receipt/ReceiptForm";
import ReceiptPreview from "@/components/receipt/ReceiptPreview";

export default function CreateReceiptPage() {
  const [receipt, setReceipt] = useState({
    receiptNo: "",
    memberName: "",
    flatNo: "",
    mobile: "",
    email: "",
    paymentFor: "Maintenance",
    maintenanceMonth: "",
    amount: "",
    amountWords: "",
    paymentMode: "Cash",
    transactionId: "",
    chequeNo: "",
    remarks: "",
    pdfUrl: "",
  });

  return (
    <DashboardLayout>
      <div className="space-y-8">

        {/* Page Header */}

        <div className="rounded-xl bg-white p-6 shadow-lg border border-gray-200">

          <h1 className="text-3xl font-bold text-slate-800">
            Create Receipt
          </h1>

          <p className="mt-2 text-gray-500">
            Generate Society Maintenance Receipt
          </p>

        </div>

        {/* Form & Preview */}

        <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">

          <div>

            <ReceiptForm
              receipt={receipt}
              setReceipt={setReceipt}
            />

          </div>

          <div>

            <ReceiptPreview
              receipt={receipt}
            />

          </div>

        </div>

      </div>
    </DashboardLayout>
  );
}
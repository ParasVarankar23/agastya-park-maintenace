"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";

import Button from "@/components/common/Button";
import Input from "@/components/common/Input";

export default function ReceiptForm() {
  const {
    register,
    handleSubmit,
    reset,
  } = useForm();

  const [loading, setLoading] = useState(false);

  async function onSubmit(formData) {
    try {
      setLoading(true);

      const { data } = await axios.post(
        "/api/receipt/create",
        formData
      );

      if (data.success) {
        toast.success("Receipt Generated Successfully");
        reset();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-xl bg-white p-8 shadow-lg border border-gray-200"
    >
      <h2 className="mb-8 text-2xl font-bold text-slate-800">
        Create Maintenance Receipt
      </h2>

      <div className="grid gap-6 md:grid-cols-2">

        <Input
          label="Member Name"
          placeholder="Enter Member Name"
          {...register("memberName", { required: true })}
        />

        <Input
          label="Flat Number"
          placeholder="Enter Flat Number"
          {...register("flatNo", { required: true })}
        />

        <Input
          label="Mobile Number"
          placeholder="9876543210"
          {...register("mobile")}
        />

        <Input
          label="Email"
          type="email"
          placeholder="abc@gmail.com"
          {...register("email")}
        />

        <div>
          <label className="mb-2 block text-sm font-semibold">
            Payment For
          </label>

          <select
            {...register("paymentFor")}
            className="w-full rounded-lg border border-gray-300 px-4 py-3"
          >
            <option value="Maintenance">
              Maintenance
            </option>

            <option value="Parking">
              Parking
            </option>

            <option value="Water Charges">
              Water Charges
            </option>

            <option value="Other">
              Other
            </option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold">
            Maintenance Month
          </label>

          <input
            type="month"
            {...register("maintenanceMonth")}
            className="w-full rounded-lg border border-gray-300 px-4 py-3"
          />
        </div>

        <Input
          label="Amount"
          type="number"
          placeholder="700"
          {...register("amount", { required: true })}
        />

        <div>
          <label className="mb-2 block text-sm font-semibold">
            Payment Mode
          </label>

          <select
            {...register("paymentMode")}
            className="w-full rounded-lg border border-gray-300 px-4 py-3"
          >
            <option value="Cash">Cash</option>
            <option value="UPI">UPI</option>
            <option value="Cheque">Cheque</option>
            <option value="NEFT">NEFT</option>
            <option value="RTGS">RTGS</option>
          </select>
        </div>

        <Input
          label="Transaction ID"
          placeholder="Optional"
          {...register("transactionId")}
        />

        <Input
          label="Cheque Number"
          placeholder="Optional"
          {...register("chequeNo")}
        />

      </div>

      <div className="mt-6">

        <label className="mb-2 block text-sm font-semibold">
          Remarks
        </label>

        <textarea
          rows="4"
          {...register("remarks")}
          className="w-full rounded-lg border border-gray-300 px-4 py-3"
          placeholder="Enter Remarks"
        />

      </div>

      <div className="mt-8">

        <Button
          type="submit"
          disabled={loading}
        >
          {loading
            ? "Generating Receipt..."
            : "Generate Receipt"}
        </Button>

      </div>

    </form>
  );
}
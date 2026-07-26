"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";

import DashboardLayout from "@/components/layout/DashboardLayout";
import ReceiptCard from "@/components/receipt/ReceiptCard";
import Loader from "@/components/common/Loader";

export default function VerifyReceiptPage() {

    const { receiptNo } = useParams();

    const [receipt, setReceipt] = useState(null);
    const [searchReceiptNo, setSearchReceiptNo] = useState("");

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        if (receiptNo) {

            setSearchReceiptNo(receiptNo);
            loadReceipt();

        }

    }, [receiptNo]);

    async function loadReceipt() {

        try {

            setLoading(true);

            const { data } = await axios.get(
                `/api/receipt/verify/${receiptNo}`
            );

            if (data.success) {

                setReceipt(data.receipt);

            } else {

                toast.error(data.message);

            }

        } catch (error) {

            toast.error(

                error?.response?.data?.message ||

                "Receipt not found."

            );

        } finally {

            setLoading(false);

        }

    }

    if (loading) {

        return (

            <DashboardLayout>

                <Loader />

            </DashboardLayout>

        );

    }

    if (!receipt) {

        return (

            <DashboardLayout>

                <div className="rounded-xl bg-white p-10 text-center shadow-lg">

                    <h1 className="text-3xl font-bold text-red-600">

                        Receipt Not Found

                    </h1>

                    <p className="mt-4 text-gray-500">

                        We could not find receipt <strong>{searchReceiptNo}</strong>.

                    </p>

                </div>

            </DashboardLayout>

        );

    }

    return (

        <DashboardLayout>

            <div className="space-y-8">

                <div className="rounded-xl bg-white border border-gray-200 p-6 shadow-lg">

                    <h1 className="text-3xl font-bold text-slate-800">

                        Receipt Verification

                    </h1>

                    <p className="mt-2 text-gray-500">

                        Verify and download maintenance receipt.

                    </p>

                </div>

                <ReceiptCard

                    receipt={receipt}

                />

            </div>

        </DashboardLayout>

    );

}
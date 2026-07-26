"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

import DashboardLayout from "@/components/layout/DashboardLayout";
import DashboardCards from "@/components/dashboard/DashboardCards";
import CollectionChart from "@/components/dashboard/CollectionChart";
import RecentReceipts from "@/components/dashboard/RecentReceipts";

export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    checkLogin();
  }, []);

  async function checkLogin() {
    try {
      await axios.get("/api/auth/me");
    } catch {
      router.push("/login");
    }
  }

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold">
        Dashboard
      </h1>
    </DashboardLayout>
  );
}
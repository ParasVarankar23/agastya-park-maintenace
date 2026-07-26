"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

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
      const response = await fetch("/api/auth/me", {
        method: "GET",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Unauthorized");
      }
    } catch {
      router.replace("/");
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
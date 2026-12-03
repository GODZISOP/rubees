"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import AdminPanel from "@/admin/AdminPanel";

export default function AdminPage() {
  const router = useRouter();

  useEffect(() => {
    document.title = "Control Panel | Multi-Website Admin";
  }, []);

  const handleExitAdmin = (targetSlug?: string) => {
    if (targetSlug) {
      router.push(`/?site=${encodeURIComponent(targetSlug)}`);
    } else {
      router.push("/");
    }
  };

  return <AdminPanel onExitAdmin={handleExitAdmin} />;
}

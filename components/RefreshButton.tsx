"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function RefreshButton({ id }: { id: string }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  async function handleRefresh() {
    setLoading(true);
    try {
      await axios.post(`/api/services/${id}/check`);
      router.refresh();
    } catch (_) {
      alert("Failed to refresh service. Please try again.");
    } finally {
      setLoading(false);
    }
  }
  return (
    <button
      onClick={handleRefresh}
      disabled={loading}
      className="bg-green-600 text-white px-3 py-1 rounded text-sm disabled:opacity-50"
    >
      {loading ? "Checking..." : "Refresh"}
    </button>
  );
}

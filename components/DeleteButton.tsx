"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function DeleteButton({ id }: { id: string }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  async function handleDelete() {
    setLoading(true);
    try {
      await axios.delete(`/api/services/${id}`);
      router.refresh();
    } catch (_) {
      alert("Failed to delete service. Please try again.");
    } finally {
      setLoading(false);
    }
  }
  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="bg-red-500 text-white px-3 py-1 rounded text-sm disabled:opacity-50"
    >
      {loading ? "Deleting..." : "Delete"}
    </button>
  );
}

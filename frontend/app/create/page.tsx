"use client";
import React, { useState } from "react";
// import { api } from '../lib/api';
// import { useRouter } from 'next/router';
import Link from "next/link";
import { api } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function CreatePage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await api.post("/api/feedback", { name, comment, rating });
      router.push("/");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setError(err?.response?.data?.message || "Error creating feedback");
    }
  };

  return (
    <div className="p-6">
      <header className="mb-4">
        <Link href="/">
          <span className="text-sm text-blue-600">← Back</span>
        </Link>
        <h1 className="text-2xl font-bold">Create Feedback</h1>
      </header>

      <form onSubmit={submit} className="max-w-lg">
        <div className="mb-2">
          <label className="block">Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border px-2 py-1 w-full rounded"
            required
          />
        </div>

        <div className="mb-2">
          <label className="block">Comment (≤1000 chars)</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="border px-2 py-1 w-full rounded"
            rows={6}
            maxLength={1000}
          />
        </div>

        <div className="mb-2">
          <label className="block">Rating</label>
          <select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            className="border px-2 py-1 rounded"
          >
            <option value={5}>5</option>
            <option value={4}>4</option>
            <option value={3}>3</option>
            <option value={2}>2</option>
            <option value={1}>1</option>
          </select>
        </div>

        {error && <div className="text-red-600 mb-2">{error}</div>}

        <div>
          <button
            type="submit"
            className="bg-blue-600 text-white px-3 py-2 rounded"
          >
            Create
          </button>
        </div>
      </form>
    </div>
  );
}

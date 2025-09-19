/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useEffect, useState } from "react";
import { api } from "../../../lib/api";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";

export default function EditPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id;
  const [data, setData] = useState<any>(null);
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    const fetch = async () => {
      try {
        const res = await api.get("/api/feedback", {
          params: { page: 1, limit: 1, _id: id },
        });      
        const found = res.data.data.find((f: any) => f._id === id);
        if (!found) {
          setError("Not found");
          return;
        }
        setData(found);
        setComment(found.comment);
        setRating(found.rating);
      } catch (err) {
        setError("Error fetching item");
      }
    };
    fetch();
  }, [id]);

  const savePatch = async () => {
    try {
      await api.patch(`/api/feedback/${id}`, { comment, rating });
      router.push("/");
    } catch (err: any) {
      setError(err?.response?.data?.message || "Error updating");
    }
  };

  if (!data) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6">
      <header className="mb-4">
        <Link href="/">
          <span className="text-sm text-blue-600">← Back</span>
        </Link>
        <h1 className="text-2xl font-bold">Edit Feedback</h1>
      </header>

      <div className="max-w-lg">
        <div className="mb-2">
          <strong>Name:</strong> {data.name}
        </div>

        <div className="mb-2">
          <label>Comment</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="border px-2 py-1 w-full rounded"
            rows={6}
            maxLength={1000}
          />
        </div>

        <div className="mb-2 space-x-2 py-3">
          <label>Rating</label>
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

        {error && <div className="text-red-600">{error}</div>}

        <div className="mt-2">
          <button
            onClick={savePatch}
            className="bg-green-600 text-white px-3 py-2 rounded"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

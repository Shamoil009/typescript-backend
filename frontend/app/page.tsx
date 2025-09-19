"use client";
import React, { useEffect, useState } from "react";
import { api } from "../lib/api";
import Link from "next/link";

type Feedback = {
  _id: string;
  name: string;
  comment: string;
  rating: number;
  createdAt: string;
};

type Metrics = {
  averageRating: number;
  counts: Record<string, number>;
  computedAt: string;
};

export default function Home() {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [total, setTotal] = useState(0);
  const [nameFilter, setNameFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState<number | "">("");
  const [metrics, setMetrics] = useState<Metrics | null>(null);

  const fetchList = async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const params: any = { page, limit };
    if (nameFilter) params.name = nameFilter;
    if (ratingFilter) params.rating = ratingFilter;
    const res = await api.get("/api/feedback", { params });
    setFeedbacks(res.data.data);
    setTotal(res.data.total);
  };

  const fetchMetrics = async () => {
    try {
      const res = await api.get("/api/metrics");
      setMetrics(res.data);
    } catch (err) {
      setMetrics(null);
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  useEffect(() => {
    fetchMetrics();
    const t = setInterval(fetchMetrics, 15000); // 15s 
    return () => clearInterval(t);
  }, []);

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="p-6 ">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Developer Feedback Portal</h1>
        <Link href="/create">
          <span className="bg-blue-600 text-white px-3 py-2 rounded">
            Create Feedback
          </span>
        </Link>
      </header>

      <section className=" mb-6">
        <h2 className="font-semibold">Metrics</h2>
        {metrics ? (
          <div className="bg-gray-100 p-4 border rounded mt-2">
            <div>
              <span className=" font-semibold">Average Rating: </span>{" "}
              {metrics.averageRating}
            </div>
            <div className="grid grid-cols-5 gap-2 mt-2">
              {["1", "2", "3", "4", "5"].map((r) => (
                <div
                  key={r}
                  className="bg-white p-2 border rounded text-center"
                >
                  <div className="text-base font-semibold">Rating {r}</div>
                  <div className="text-lg">{metrics.counts?.[r] ?? 0}</div>
                </div>
              ))}
            </div>
          
          </div>
        ) : (
          <div className="text-sm text-gray-500">No metrics available yet.</div>
        )}
      </section>

      <section className="mb-4 pt-10">
        <div className="pb-6 flex gap-2 items-end">
          <div>
            <label className="block text-sm pb-2">Filter by name</label>
            <input
              value={nameFilter}
              onChange={(e) => setNameFilter(e.target.value)}
              className="border px-2 py-1 rounded"
            />
          </div>
          <div>
            <label className="block text-sm pb-2">Filter by rating</label>
            <select
              value={ratingFilter}
              onChange={(e) =>
                setRatingFilter(e.target.value ? Number(e.target.value) : "")
              }
              className="border px-2 py-1 rounded"
            >
              <option value="">All</option>
              <option value="5">5</option>
              <option value="4">4</option>
              <option value="3">3</option>
              <option value="2">2</option>
              <option value="1">1</option>
            </select>
          </div>
          <div>
            <button
              onClick={() => {
                setPage(1);
                fetchList();
              }}
              className="bg-orange-600 px-4 py-1 text-white rounded cursor-pointer hover:bg-orange-500"
            >
              Apply
            </button>
          </div>
        </div>
      </section>

      <section>
        <table className="min-w-full border">
          <thead>
            <tr>
              <th className="border p-3">Name</th>
              <th className="border p-3">Comment</th>
              <th className="border p-3">Rating</th>
              <th className="border p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {feedbacks.map((f) => (
              <tr key={f._id}>
                <td className="border p-3">{f.name}</td>
                <td className="border p-3">{f.comment}</td>
                <td className="border p-3">{f.rating}</td>               
                <td className="border p-3">
                  <Link href={`/edit/${f._id}`}>
                    <span className="text-blue-600">Edit</span>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-between items-center mt-4">
          <div>
            Page {page} / {totalPages || 1}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-2 py-1 border rounded"
            >
              Prev
            </button>
            <button
              onClick={() => setPage((p) => p + 1)}
              disabled={page >= totalPages}
              className="px-2 py-1 border rounded"
            >
              Next
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

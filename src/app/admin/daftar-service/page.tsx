"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import ServiceTable from "@/components/admin/ServiceTable";
import { Service } from "@/types/service";
import { Search, ListFilter, Download, ArrowLeft, ClipboardList } from "lucide-react";

export default function DaftarServicePage() {
  const [services, setServices] = useState<Service[]>([]);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("Semua");

  // Data disimpan lewat halaman admin utama, di sini kita cuma baca
  useEffect(() => {
    const saved = localStorage.getItem("services");
    setServices(saved ? JSON.parse(saved) : []);
  }, []);

  const deleteService = (id: number) => {
    const updated = services.filter((service) => service.id !== id);
    setServices(updated);
    localStorage.setItem("services", JSON.stringify(updated));
  };

  const filteredServices = services.filter((service) => {
    const cocokSearch =
      service.nama.toLowerCase().includes(search.toLowerCase()) ||
      service.merk.toLowerCase().includes(search.toLowerCase()) ||
      service.tipe.toLowerCase().includes(search.toLowerCase()) ||
      service.kode.toLowerCase().includes(search.toLowerCase());

    const cocokStatus =
      filterStatus === "Semua" || service.status === filterStatus;

    return cocokSearch && cocokStatus;
  });

  const exportCSV = () => {
    const header = ["Kode", "Nama", "No HP", "Merk", "Tipe", "Status", "Keluhan"];
    const rows = filteredServices.map((s) => [
      s.kode, s.nama, s.nohp, s.merk, s.tipe, s.status, s.keluhan.replace(/,/g, ";"),
    ]);
    const csv = [header, ...rows].map((r) => r.join(",")).join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `daftar-service-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">

        {/* Header halaman */}
        <div className="bg-slate-900 rounded-2xl p-6 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
          />
          <div className="absolute -right-10 -top-16 w-56 h-56 rounded-full bg-emerald-500/20 blur-3xl" />

          <div className="flex items-center justify-between relative flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                <ClipboardList className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-widest text-emerald-400 uppercase mb-0.5">
                  Arsip Service
                </p>
                <h1 className="text-2xl font-bold text-white">Daftar Semua Service</h1>
                <p className="text-slate-400 text-sm mt-0.5">
                  {filteredServices.length} dari {services.length} tiket ditampilkan
                </p>
              </div>
            </div>

            <Link
              href="/admin"
              className="flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg px-3.5 py-2 transition"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali ke Dashboard
            </Link>
          </div>
        </div>

        {/* Search, filter, export */}
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1 md:max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Cari kode, nama, merk, tipe..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none focus:outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15"
            />
          </div>

          <div className="relative">
            <ListFilter className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="appearance-none bg-white border border-slate-200 rounded-xl pl-10 pr-9 py-3 text-sm text-slate-800 outline-none focus:outline-none cursor-pointer transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15"
            >
              <option value="Semua">Semua Status</option>
              <option value="Baru Masuk">Baru Masuk</option>
              <option value="Sedang Dikerjakan">Sedang Dikerjakan</option>
              <option value="Menunggu Sparepart">Menunggu Sparepart</option>
              <option value="Selesai">Selesai</option>
            </select>
          </div>

          <button
            onClick={exportCSV}
            disabled={filteredServices.length === 0}
            className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-xl px-4 py-3 transition md:ml-auto outline-none focus:outline-none"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>

        {/* Tabel — tanpa tombol Edit karena halaman ini khusus lihat/arsip */}
        <ServiceTable
          services={filteredServices}
          onDelete={deleteService}
          onEdit={() => {}}
        />
      </main>
    </div>
  );
}

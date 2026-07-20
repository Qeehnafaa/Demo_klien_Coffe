"use client";

import { useEffect, useState } from "react";

import Header from "@/components/admin/Header";
import StatsCards from "@/components/admin/StatsCards";
import ServiceForm from "@/components/admin/ServiceForm";
import ServiceTable from "@/components/admin/ServiceTable";
import Link from "next/link";
import { Search, ListFilter, ArrowRight,ArrowLeft } from "lucide-react";

import { Service } from "@/types/service";

export default function AdminPage() {
  const [services, setServices] = useState<Service[]>(() => {
    if (typeof window === "undefined") return [];

    const saved = localStorage.getItem("services");
    return saved ? JSON.parse(saved) : [];
  });

  const [editingService, setEditingService] = useState<Service | null>(null);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("Semua");

  useEffect(() => {
    localStorage.setItem("services", JSON.stringify(services));
  }, [services]);

  const addService = (service: Omit<Service, "id" | "kode">) => {
    const newService: Service = {
      id: Date.now(),
      kode: `SRV-${String(services.length + 1).padStart(3, "0")}`,
      ...service,
    };

    setServices((prev) => [...prev, newService]);
  };

  const deleteService = (id: number) => {
    setServices((prev) => prev.filter((service) => service.id !== id));
  };

  const updateService = (updated: Service) => {
    setServices((prev) =>
      prev.map((service) =>
        service.id === updated.id ? updated : service
      )
    );

    setEditingService(null);
  };

  const filteredServices = services.filter((service) => {
    const cocokSearch =
      service.nama.toLowerCase().includes(search.toLowerCase()) ||
      service.merk.toLowerCase().includes(search.toLowerCase()) ||
      service.tipe.toLowerCase().includes(search.toLowerCase());

    const cocokStatus =
      filterStatus === "Semua" ||
      service.status === filterStatus;

    return cocokSearch && cocokStatus;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        <Header />

        {/* Search & filter */}
        <div className="flex flex-col md:flex-row gap-3">
  <div className="relative flex-1 md:max-w-md">
    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
    <input
      type="text"
      placeholder="Cari nama, merk, tipe..."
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

  <div className="flex items-center gap-3 md:ml-auto">
  <Link
    href="/"
    className="flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-emerald-700 bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-200 rounded-xl px-3.5 py-3 transition"
  >
    <ArrowLeft className="w-4 h-4" />
    Ke Halaman Utama
  </Link>

  <Link
    href="/admin/daftar-service"
    className="flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-emerald-700 bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-200 rounded-xl px-3.5 py-3 transition"
  >
    Lihat Semua Service
    <ArrowRight className="w-4 h-4" />
  </Link>
</div>
</div>

        <StatsCards services={filteredServices} />

        <ServiceForm
          onAdd={addService}
          editingService={editingService}
          onUpdate={updateService}
        />

        <ServiceTable
          services={filteredServices}
          onDelete={deleteService}
          onEdit={setEditingService}
        />
      </main>
    </div>
  );
}

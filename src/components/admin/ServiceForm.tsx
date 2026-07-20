"use client";

import { useEffect, useState } from "react";
import { Service } from "@/types/service";
import { User, Phone, Smartphone, Tag, ClipboardList, ChevronDown, Check } from "lucide-react";

interface ServiceFormProps {
  onAdd: (service: Omit<Service, "id" | "kode">) => void;
  editingService: Service | null;
  onUpdate: (service: Service) => void;
}

const STATUS_STYLES: Record<
  Service["status"],
  { dot: string; text: string; bg: string; border: string }
> = {
  "Baru Masuk": { dot: "bg-amber-500", text: "text-amber-800", bg: "bg-amber-50", border: "border-amber-200" },
  "Sedang Dikerjakan": { dot: "bg-blue-500", text: "text-blue-800", bg: "bg-blue-50", border: "border-blue-200" },
  "Menunggu Sparepart": { dot: "bg-rose-500", text: "text-rose-800", bg: "bg-rose-50", border: "border-rose-200" },
  "Selesai": { dot: "bg-emerald-500", text: "text-emerald-800", bg: "bg-emerald-50", border: "border-emerald-200" },
};

function Field({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ElementType;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border border-slate-200 rounded-xl px-4 py-2.5 transition focus-within:border-emerald-500 focus-within:ring-4 focus-within:ring-emerald-500/15">
      <label className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400 mb-0.5">
        <Icon className="w-3 h-3" />
        {label}
      </label>
      {children}
    </div>
  );
}

export default function ServiceForm({
  onAdd,
  editingService,
  onUpdate,
}: ServiceFormProps) {
  const [form, setForm] = useState({
    nama: "",
    nohp: "",
    merk: "",
    tipe: "",
    keluhan: "",
    status: "Baru Masuk" as Service["status"],
  });

  useEffect(() => {
    if (editingService) {
      setForm({
        nama: editingService.nama,
        nohp: editingService.nohp,
        merk: editingService.merk,
        tipe: editingService.tipe,
        keluhan: editingService.keluhan,
        status: editingService.status,
      });
    }
  }, [editingService]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    if (editingService) {
      onUpdate({
        id: editingService.id,
        kode: editingService.kode,
        ...form,
      });
    } else {
      onAdd(form);
    }

    setForm({
      nama: "",
      nohp: "",
      merk: "",
      tipe: "",
      keluhan: "",
      status: "Baru Masuk",
    });
  };

  const statusStyle = STATUS_STYLES[form.status];

  return (
    <div className="bg-white rounded-2xl shadow-sm mt-8 overflow-hidden">

      {/* Header */}
      <div className="bg-slate-900 px-6 pt-5 pb-6 relative overflow-hidden">
        <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-emerald-500/10" />
        <div className="absolute -right-2 top-8 w-16 h-16 rounded-full bg-emerald-500/10" />
        <div className="flex items-center justify-between relative">
          <div>
            <p className="font-mono text-[11px] tracking-widest text-emerald-400 uppercase">
              {editingService ? "Edit Tiket Servis" : "Tiket Servis Baru"}
            </p>
            <h2 className="text-2xl text-white font-semibold mt-1">
              {editingService ? "Edit Service" : "Tambah Service"}
            </h2>
          </div>
          <span
            className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full ${statusStyle.bg} ${statusStyle.text} border ${statusStyle.border}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`} />
            {form.status}
          </span>
        </div>
      </div>

      {/* Perforated divider */}
      <div
        className="h-4"
        style={{
          background:
            "radial-gradient(circle 10px at 0 50%, transparent 10px, #0f172a 10.5px) left, radial-gradient(circle 10px at 100% 50%, transparent 10px, #0f172a 10.5px) right",
          backgroundRepeat: "no-repeat",
          backgroundSize: "51% 100%",
        }}
      />

      {/* Body */}
      <div className="px-6 pb-6 pt-5 space-y-5">

        {/* Data Pelanggan */}
        <div>
          <p className="font-mono text-[10px] tracking-widest text-slate-400 uppercase mb-2">
            Data Pelanggan
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Field icon={User} label="Nama Pelanggan">
              <input
                name="nama"
                value={form.nama}
                onChange={handleChange}
                placeholder="cth. Budi Santoso"
                className="w-full text-sm text-slate-800 placeholder-slate-400 outline-none focus:outline-none bg-transparent"
              />
            </Field>
            <Field icon={Phone} label="No HP">
              <input
                name="nohp"
                value={form.nohp}
                onChange={handleChange}
                placeholder="08xx-xxxx-xxxx"
                className="w-full text-sm text-slate-800 placeholder-slate-400 outline-none focus:outline-none bg-transparent"
              />
            </Field>
          </div>
        </div>

        {/* Data Perangkat */}
        <div>
          <p className="font-mono text-[10px] tracking-widest text-slate-400 uppercase mb-2">
            Data Perangkat
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Field icon={Smartphone} label="Merk HP">
              <input
                name="merk"
                value={form.merk}
                onChange={handleChange}
                placeholder="cth. Samsung"
                className="w-full text-sm text-slate-800 placeholder-slate-400 outline-none focus:outline-none bg-transparent"
              />
            </Field>
            <Field icon={Tag} label="Tipe HP">
              <input
                name="tipe"
                value={form.tipe}
                onChange={handleChange}
                placeholder="cth. A54 5G"
                className="w-full text-sm text-slate-800 placeholder-slate-400 outline-none focus:outline-none bg-transparent"
              />
            </Field>
          </div>
        </div>

        {/* Keluhan */}
        <div>
          <p className="font-mono text-[10px] tracking-widest text-slate-400 uppercase mb-2">
            Keluhan
          </p>
          <div className="border border-slate-200 rounded-xl px-4 py-3 transition focus-within:border-emerald-500 focus-within:ring-4 focus-within:ring-emerald-500/15">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400 mb-1">
              <ClipboardList className="w-3 h-3" />
              Deskripsi kerusakan
            </div>
            <textarea
              name="keluhan"
              value={form.keluhan}
              onChange={handleChange}
              placeholder="cth. Layar retak, baterai boros..."
              rows={3}
              className="w-full text-sm text-slate-800 placeholder-slate-400 outline-none focus:outline-none bg-transparent resize-none"
            />
          </div>
        </div>

        {/* Status */}
        <div>
          <p className="font-mono text-[10px] tracking-widest text-slate-400 uppercase mb-2">
            Status
          </p>
          <div className="relative">
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className={`w-full appearance-none text-sm font-medium pl-10 pr-9 py-3 rounded-xl border outline-none focus:outline-none cursor-pointer transition focus:ring-4 focus:ring-emerald-500/15 ${statusStyle.bg} ${statusStyle.text} ${statusStyle.border}`}
            >
              {Object.keys(STATUS_STYLES).map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <span className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full ${statusStyle.dot}`} />
            <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
          </div>
        </div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          className="w-full bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-semibold text-sm rounded-xl py-3.5 flex items-center justify-center gap-2 transition outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
        >
          <Check className="w-4 h-4" />
          {editingService ? "Update Service" : "Simpan Service"}
        </button>

      </div>
    </div>
  );
}

"use client";

import { Service } from "@/types/service";
import { Pencil, Trash2, Inbox } from "lucide-react";

interface ServiceTableProps {
  services: Service[];
  onDelete: (id: number) => void;
  onEdit: (service: Service) => void;
}

const STATUS_STYLES: Record<Service["status"], { dot: string; text: string; bg: string; border: string }> = {
  "Baru Masuk": { dot: "bg-amber-500", text: "text-amber-800", bg: "bg-amber-50", border: "border-amber-200" },
  "Sedang Dikerjakan": { dot: "bg-blue-500", text: "text-blue-800", bg: "bg-blue-50", border: "border-blue-200" },
  "Menunggu Sparepart": { dot: "bg-rose-500", text: "text-rose-800", bg: "bg-rose-50", border: "border-rose-200" },
  "Selesai": { dot: "bg-emerald-500", text: "text-emerald-800", bg: "bg-emerald-50", border: "border-emerald-200" },
};

export default function ServiceTable({
  services,
  onDelete,
  onEdit,
}: ServiceTableProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 mt-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Daftar Service</h2>
        <span className="text-xs font-mono text-slate-400 bg-slate-50 border border-slate-200 rounded-full px-3 py-1">
          {services.length} tiket
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200">
              <th className="text-left py-3 pr-4 font-mono text-[11px] tracking-widest text-slate-400 uppercase">Kode</th>
              <th className="text-left py-3 pr-4 font-mono text-[11px] tracking-widest text-slate-400 uppercase">Nama</th>
              <th className="text-left py-3 pr-4 font-mono text-[11px] tracking-widest text-slate-400 uppercase">Merk / Tipe</th>
              <th className="text-left py-3 pr-4 font-mono text-[11px] tracking-widest text-slate-400 uppercase">No HP</th>
              <th className="text-left py-3 pr-4 font-mono text-[11px] tracking-widest text-slate-400 uppercase">Status</th>
              <th className="text-left py-3 pr-4 font-mono text-[11px] tracking-widest text-slate-400 uppercase">Keluhan</th>
              <th className="text-right py-3 font-mono text-[11px] tracking-widest text-slate-400 uppercase">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {services.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-16">
                  <div className="flex flex-col items-center gap-2 text-slate-400">
                    <Inbox className="w-8 h-8" />
                    <p className="text-sm">Belum ada data service.</p>
                  </div>
                </td>
              </tr>
            ) : (
              services.map((service) => {
                const statusStyle = STATUS_STYLES[service.status];
                return (
                  <tr
                    key={service.id}
                    className="border-b border-slate-100 hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="py-3.5 pr-4">
                      <span className="font-mono text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-md px-2 py-1">
                        {service.kode}
                      </span>
                    </td>
                    <td className="py-3.5 pr-4 font-medium text-slate-800">{service.nama}</td>
                    <td className="py-3.5 pr-4 text-slate-600">
                      {service.merk}
                      <span className="text-slate-400"> · {service.tipe}</span>
                    </td>
                    <td className="py-3.5 pr-4 text-slate-600">{service.nohp}</td>
                    <td className="py-3.5 pr-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${statusStyle.bg} ${statusStyle.text} ${statusStyle.border}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`} />
                        {service.status}
                      </span>
                    </td>
                    <td className="py-3.5 pr-4 max-w-xs truncate text-slate-500">{service.keluhan}</td>
                    <td className="py-3.5">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => onEdit(service)}
                          className="flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 px-2.5 py-1.5 rounded-lg transition-colors"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          Edit
                        </button>
                        <button
                          onClick={() => {
                            if (confirm("Yakin ingin menghapus service ini?")) {
                              onDelete(service.id);
                            }
                          }}
                          className="flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-rose-700 hover:bg-rose-50 px-2.5 py-1.5 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

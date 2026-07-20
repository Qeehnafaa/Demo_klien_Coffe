"use client";

import { Service } from "@/types/service";
import { ClipboardList, Wrench, PackageSearch, CheckCircle2, LucideIcon } from "lucide-react";

interface Props {
  services: Service[];
}

const CARD_STYLES: Record<
  string,
  { icon: LucideIcon; iconText: string; iconBg: string; accent: string }
> = {
  "Total Service": { icon: ClipboardList, iconText: "text-slate-700", iconBg: "bg-slate-100", accent: "bg-slate-900" },
  "Sedang Dikerjakan": { icon: Wrench, iconText: "text-blue-700", iconBg: "bg-blue-50", accent: "bg-blue-500" },
  "Menunggu Sparepart": { icon: PackageSearch, iconText: "text-rose-700", iconBg: "bg-rose-50", accent: "bg-rose-500" },
  "Selesai": { icon: CheckCircle2, iconText: "text-emerald-700", iconBg: "bg-emerald-50", accent: "bg-emerald-500" },
};

export default function StatsCards({ services }: Props) {
  const total = services.length;

  const proses = services.filter(
    (s) => s.status === "Sedang Dikerjakan"
  ).length;

  const sparepart = services.filter(
    (s) => s.status === "Menunggu Sparepart"
  ).length;

  const selesai = services.filter(
    (s) => s.status === "Selesai"
  ).length;

  const stats = [
    { title: "Total Service", value: total },
    { title: "Sedang Dikerjakan", value: proses },
    { title: "Menunggu Sparepart", value: sparepart },
    { title: "Selesai", value: selesai },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">
      {stats.map((item) => {
        const style = CARD_STYLES[item.title];
        const Icon = style.icon;
        return (
          <div
            key={item.title}
            className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 relative overflow-hidden"
          >
            <span className={`absolute top-0 left-0 h-1 w-full ${style.accent}`} />

            <div className="flex items-start justify-between">
              <p className="text-sm font-medium text-slate-500">{item.title}</p>
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${style.iconBg}`}>
                <Icon className={`w-4.5 h-4.5 ${style.iconText}`} />
              </div>
            </div>

            <h2 className="text-4xl font-bold mt-3 text-slate-900 tabular-nums">
              {item.value}
            </h2>
          </div>
        );
      })}
    </div>
  );
}

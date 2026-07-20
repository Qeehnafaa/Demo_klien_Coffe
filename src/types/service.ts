export interface Service {
  id: number;
  kode: string;
  nama: string;
  nohp: string;
  merk: string;
  tipe: string;
  keluhan: string;
  status:
    | "Baru Masuk"
    | "Sedang Dikerjakan"
    | "Menunggu Sparepart"
    | "Selesai";
}
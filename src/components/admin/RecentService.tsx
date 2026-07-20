const services = [
  {
    id: 1,
    customer: "Budi",
    phone: "Samsung A54",
    status: "Proses",
  },
  {
    id: 2,
    customer: "Andi",
    phone: "iPhone 13",
    status: "Menunggu Sparepart",
  },
];
    
export default function RecentService() {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 mt-8">
      <h2 className="text-xl font-semibold mb-5">
        Service Menunggu
      </h2>

      <div className="space-y-4">
        {services.map((item) => (
          <div
            key={item.id}
            className="flex justify-between items-center border-b pb-3"
          >
            <div>
              <p className="font-semibold">{item.customer}</p>
              <p className="text-gray-500 text-sm">
                {item.phone}
              </p>
            </div>

            <span className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 text-sm">
              {item.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
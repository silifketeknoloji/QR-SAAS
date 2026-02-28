export default function AdminDashboardPage() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Platform Yonetimi</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-800 rounded-xl p-6">
          <p className="text-sm text-gray-400">Toplam Isletme</p>
          <p className="text-3xl font-bold mt-1">0</p>
        </div>
        <div className="bg-gray-800 rounded-xl p-6">
          <p className="text-sm text-gray-400">Toplam Kullanici</p>
          <p className="text-3xl font-bold mt-1">0</p>
        </div>
        <div className="bg-gray-800 rounded-xl p-6">
          <p className="text-sm text-gray-400">Aylik Tarama</p>
          <p className="text-3xl font-bold mt-1">0</p>
        </div>
      </div>
    </div>
  );
}

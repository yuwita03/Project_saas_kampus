import { useState } from "react"
import Admin from "./navbar"

export default function Reports({ receipt = [], setRole }) {
  const [activeTab, setActiveTab] = useState("harian")
  const [selectedPeriod, setSelectedPeriod] = useState("")
  const [reportData, setReportData] = useState(null)

  const tabs = [
    { id: "harian", label: "Harian" },
    { id: "mingguan", label: "Mingguan" },
    { id: "bulanan", label: "Bulanan" },
  ]

  const totalPendapatan = receipt.reduce((total, item) => {
    return total + item.total
  }, 0)

  const jumlahTransaksi = receipt.length

  const Transaksi = receipt.flatMap(item => item.items)

  const itemCount = Transaksi.reduce((acc, item) => {
    acc[item.name] = (acc[item.name] ?? 0) + item.qty
    return acc
  }, {})

  const itemTerlaris = Object.entries(itemCount)
    .sort((a, b) => b[1] - a[1])
    .at(0)

  const getPeriodOptions = () => {
    const tglUnik = [...new Set(receipt.map(trx => trx.date.split("T")[0]))]

    return tglUnik.map(tgl => ({
      value: tgl,
      label: tgl
    }))
  }

  const generateReport = () => {
    const filtered = receipt.filter(trx => trx.date.split("T")[0] === selectedPeriod)
    setReportData({
      totalPendapatan: filtered.reduce((total, item) => {
        return total = total + item.total
      }, 0),
      jumlahTransaksi: filtered.length,
      rataRata: totalPendapatan / jumlahTransaksi,
      itemTerlaris: Object.entries(itemCount)
    .sort((a, b) => b[1] - a[1])
    .at(0),
      transactions: filtered
    })
  }

  return (
    <div className="min-h-screen bg-[#ececec]">
      <Admin role="Admin" setRole={setRole} />

      <div className="max-w-6xl mx-auto py-10 px-6">
        {/* HEADER */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#242424]">Laporan Keuangan</h1>
          <p className="text-gray-500 mt-1">Pilih periode untuk melihat laporan</p>
        </div>

        {/* TAB */}
        <div className="flex gap-3 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id)
                setSelectedPeriod("")
                setReportData(null)
              }}
              className={`px-6 py-2 rounded-xl font-bold transition cursor-pointer ${
                activeTab === tab.id ? "bg-[#242424] text-white" : "bg-white text-[#242424] hover:bg-gray-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* PERIOD SELECTOR */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <h2 className="font-bold text-lg mb-4">Pilih Periode</h2>

          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="text-sm text-gray-500 mb-2 block">
                {activeTab === "harian" && "Pilih Tanggal"}
                {activeTab === "mingguan" && "Pilih Minggu"}
                {activeTab === "bulanan" && "Pilih Bulan"}
              </label>

              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="w-full h-11 border border-gray-300 rounded-xl px-4 outline-none focus:border-[#242424] bg-white"
              >
                <option value="">-- Pilih Periode --</option>
                {getPeriodOptions().map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={generateReport}
              disabled={!selectedPeriod}
              className="h-11 px-6 rounded-xl bg-[#242424] text-white font-bold hover:opacity-90 transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Tampilkan
            </button>
          </div>
        </div>

        {/* DASHBOARD LAPORAN */}
        {reportData && (
          <div className="space-y-6">
            {/* SUMMARY CARDS */}
            <div className="grid grid-cols-4 gap-4">
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <p className="text-sm text-gray-500 mb-1">Total Pendapatan</p>
                <p className="text-2xl font-bold text-[#242424]">Rp {reportData.totalPendapatan?.toLocaleString()}</p>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <p className="text-sm text-gray-500 mb-1">Jumlah Transaksi</p>
                <p className="text-2xl font-bold text-[#242424]">{reportData.jumlahTransaksi}</p>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <p className="text-sm text-gray-500 mb-1">Rata-rata Transaksi</p>
                <p className="text-2xl font-bold text-[#242424]">Rp {reportData.rataRata?.toLocaleString()}</p>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <p className="text-sm text-gray-500 mb-1">Item Terlaris</p>
                <p className="text-2xl font-bold text-[#242424]">{reportData.itemTerlaris}</p>
              </div>
            </div>

            {/* TRANSACTION LIST */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="font-bold text-lg mb-4">Detail Transaksi</h2>

              {reportData.transactions?.length === 0 ? (
                <p className="text-gray-500 text-center py-8">Tidak ada transaksi</p>
              ) : (
                <div className="space-y-3">
                  {reportData.transactions?.map((trx) => (
                    <div key={trx.id} className="flex items-center justify-between border-b pb-3">
                      <div>
                        <p className="font-bold">{trx.id}</p>
                        <p className="text-sm text-gray-500">{trx.date}</p>
                        <p className="text-sm text-gray-500">{trx.items?.length} item</p>
                      </div>

                      <p className="font-bold text-lg">Rp {trx.total?.toLocaleString()}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* EMPTY STATE */}
        {!reportData && (
          <div className="bg-white rounded-2xl p-16 shadow-sm flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-full bg-[#ececec] flex items-center justify-center text-3xl mb-4">📊</div>
            <h2 className="font-bold text-xl text-[#242424] mb-2">Belum ada laporan</h2>
            <p className="text-gray-500">Pilih periode di atas lalu klik Tampilkan</p>
          </div>
        )}
      </div>
    </div>
  )
}

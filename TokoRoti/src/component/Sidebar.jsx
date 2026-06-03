export default function Sidebar({ category, setCategory }) {
  return (
    // Sidebar Kategori
   <div className="flex gap-2">
            {["all", "Roti", "Kue", "Donat", "SideMenu"].map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-1.5 rounded-xl text-sm font-bold transition cursor-pointer
                  ${category === cat 
                    ? "bg-[#242424] text-white" 
                    : "bg-white text-[#242424] hover:bg-gray-100"
                  }`}
              >
                {cat === "all" ? "Semua" : cat}
              </button>
            ))}
          </div>
  )
}

import Navbar from "../component/Navbar";
import Sidebar from "../component/Sidebar";
import ProductList from "../component/ProductList";
import Footer from "../component/Footer";

export default function Menu({ cart, setCart, deleteItem, incItem, totalHarga, role, setRole, category, setCategory }) {
  return (
    <>
      <Navbar cart={cart} setCart={setCart} incItem={incItem} deleteItem={deleteItem} totalHarga={totalHarga} role={role} setRole={setRole} />
      <div className="min-h-screen bg-[#ececec]">
        <div className="max-w-4xl mx-auto py-6 px-4 flex gap-6">
          <div className="flex flex-col gap-4">
            <Sidebar setCategory={setCategory} category={category} />
            <ProductList category={category} cart={cart} setCart={setCart} />
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
}
import { useState, useEffect } from "react";
import { Trash2, Plus, Pencil } from "lucide-react";
import Admin from "./navbar";
import api from "../service/api";

const defaultForm = {
  id: null,
  name: "",
  username: "",
  email: "",
  password: "",
  role: "Kasir",
  active: true,
};

export default function StaffManagement({ setRole }) {
  const [staffList, setStaffList] = useState([]);
  const [newStaff, setNewStaff] = useState(null);

  async function fetchStaff() {
    try {
      const response = await api.get("/users");
      setStaffList(response.data.data);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  }

  useEffect(() => {
    fetchStaff();
  }, []);

  const handleChange = (e) => {
    setNewStaff({ ...newStaff, [e.target.name]: e.target.value });
  };

  async function deleteStaff(username) {
    try {
      await api.delete(`/users/${username}`);
      fetchStaff();
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  }

  async function saveStaff(e) {
    e.preventDefault();
    try {
      if (newStaff.id === null) {
        await api.post("/users", {
          name: newStaff.name,
          username: newStaff.username,
          email: newStaff.email,
          password: newStaff.password,
          role: newStaff.role,
          active: newStaff.active,
        });
      } else {
        const payload = {
          name: newStaff.name,
          email: newStaff.email,
          role: newStaff.role,
        };
        if (newStaff.password.trim() !== "") payload.password = newStaff.password;
        await api.patch(`/users/${newStaff.username}`, payload);
      }
      fetchStaff();
      setNewStaff(null);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  }

  return (
    <div className="min-h-screen bg-[#ececec] text-[#242424]">
      <Admin setRole={setRole} />

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* HEADER */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold">Staff Management</h1>
          <button
            onClick={() => setNewStaff({ ...defaultForm })}
            className="flex items-center gap-2 bg-[#242424] text-white px-5 py-2 rounded-xl font-bold hover:opacity-90 cursor-pointer"
          >
            <Plus size={18} />
            Add Staff
          </button>
        </div>

        {/* STAFF LIST */}
        <div className="flex flex-col gap-4">
          {staffList.map((staff) => (
            <div key={staff.id} className="bg-white rounded-2xl p-5 flex items-center justify-between shadow-md">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#242424] text-white flex items-center justify-center font-bold text-lg">
                  {staff.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-lg">{staff.name}</p>
                  <p className="text-gray-500 text-sm">{staff.role}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setNewStaff({ ...staff, password: "" })}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#242424] text-white font-bold text-sm hover:opacity-90 transition cursor-pointer"
                >
                  <Pencil size={16} />
                  Edit
                </button>

                <button
                  onClick={() => deleteStaff(staff.username)}
                  className="w-10 h-10 rounded-xl border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition flex items-center justify-center cursor-pointer"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MODAL */}
      {newStaff && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="w-[500px] bg-white rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">
                {newStaff.id === null ? "Add Staff" : "Edit Staff"}
              </h2>
              <button onClick={() => setNewStaff(null)} className="text-2xl font-bold text-gray-500 hover:text-black cursor-pointer">
                ×
              </button>
            </div>

            <form onSubmit={saveStaff} className="flex flex-col gap-4">
              <input
                type="text"
                name="name"
                placeholder="Staff name"
                value={newStaff.name}
                onChange={handleChange}
                required
                className="w-full h-11 border border-gray-300 rounded-xl px-4 outline-none focus:border-[#242424]"
              />

              <input
                type="text"
                name="username"
                placeholder="Login username"
                value={newStaff.username}
                onChange={handleChange}
                required
                disabled={newStaff.id !== null}
                className="w-full h-11 border border-gray-300 rounded-xl px-4 outline-none focus:border-[#242424] disabled:bg-gray-100 disabled:text-gray-400"
              />

              <input
                type="text"
                name="email"
                placeholder="Email"
                value={newStaff.email}
                onChange={handleChange}
                required
                className="w-full h-11 border border-gray-300 rounded-xl px-4 outline-none focus:border-[#242424]"
              />

              <input
                type="password"
                name="password"
                placeholder={newStaff.id !== null ? "Password (kosongkan jika tidak diubah)" : "Password"}
                value={newStaff.password}
                onChange={handleChange}
                required={newStaff.id === null}
                className="w-full h-11 border border-gray-300 rounded-xl px-4 outline-none focus:border-[#242424]"
              />

              <select
                name="role"
                value={newStaff.role}
                onChange={handleChange}
                required
                className="w-full h-11 border border-gray-300 rounded-xl px-4 outline-none focus:border-[#242424]"
              >
                <option value="kasir">Kasir</option>
                <option value="admin">Admin</option>
                <option value="superadmin">Super Admin</option>
                <option value="manager">Manager</option>
              </select>

              <div className="flex gap-3 mt-2">
                <button
                  type="button"
                  onClick={() => setNewStaff(null)}
                  className="flex-1 h-11 rounded-xl border border-gray-300 font-bold hover:bg-gray-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 h-11 rounded-xl bg-[#242424] text-white font-bold hover:opacity-90 cursor-pointer"
                >
                  {newStaff.id === null ? "Add Staff" : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
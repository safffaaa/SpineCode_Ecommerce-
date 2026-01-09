import { useState, useEffect } from "react";
import { X, Plus } from "lucide-react";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";

export default function AddProduct() {
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || user.role !== "admin") {
      alert("Admin access only");
      navigate("/login");
    }
  }, []);

  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    colour: "#000000",
    colourName: "",
    images: [], // array of URLs
    imageUrlInput: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const addImageUrl = () => {
    if (!form.imageUrlInput) return;

    setForm((prev) => ({
      ...prev,
      images: [...prev.images, prev.imageUrlInput],
      imageUrlInput: "",
    }));
  };

  const removeImage = (index) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async () => {
    if (!form.name || !form.price) {
      alert("Name and price required");
      return;
    }

    try {
      await api.post("/products", {
        name: form.name,
        price: form.price,
        description: form.description,
        colour: form.colour,
        colourName: form.colourName,
        images: form.images,
      });

      navigate("/admin/products");
    } catch (err) {
      alert(err.response?.data?.message || "Add product failed");
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <div className="flex items-center gap-2 mb-6">
        <button onClick={() => navigate(-1)}>
          <X />
        </button>
        <h1 className="text-xl font-semibold">Add Product</h1>
      </div>

      <div className="grid grid-cols-2 gap-10">
        {/* LEFT */}
        <div className="space-y-4">
          <input
            name="name"
            placeholder="Product Name"
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          <input
            name="price"
            placeholder="Price"
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          <textarea
            name="description"
            placeholder="Description"
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
        </div>

        {/* RIGHT */}
        <div>
          <div className="flex gap-3 mb-4">
            <input
              type="color"
              name="colour"
              value={form.colour}
              onChange={handleChange}
            />
            <input
              name="colourName"
              placeholder="Colour Name"
              onChange={handleChange}
              className="border p-2 rounded flex-1"
            />
          </div>

          {/* IMAGE URL INPUT */}
          <div className="flex gap-2 mb-3">
            <input
              name="imageUrlInput"
              placeholder="Paste image URL"
              value={form.imageUrlInput}
              onChange={handleChange}
              className="border p-2 rounded flex-1"
            />
            <button
              onClick={addImageUrl}
              className="bg-orange-500 text-white px-3 rounded"
            >
              <Plus size={16} />
            </button>
          </div>

          {/* IMAGE PREVIEW */}
          <div className="flex gap-3">
            {form.images.map((url, i) => (
              <div key={i} className="relative h-16 w-16 border rounded">
                <img src={url} className="h-full w-full object-cover rounded" />
                <button
                  onClick={() => removeImage(i)}
                  className="absolute -top-2 -right-2 bg-white rounded"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div className="flex justify-center gap-4 mt-8">
        <button
          onClick={() => navigate(-1)}
          className="border px-6 py-2 rounded-md"
        >
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          className="bg-orange-500 text-white px-6 py-2 rounded-md"
        >
          Submit
        </button>
      </div>
    </div>
  );
}

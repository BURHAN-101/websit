import { useState, useEffect } from "react";
import { X, Plus, Trash2 } from "lucide-react";

const CATEGORIES = ["Electronics", "Fashion", "Furniture", "Kitchen", "Books", "Toys", "Home"];

const EMPTY = {
  name: "", brand: "", category: "Electronics", subcategory: "",
  price: "", originalPrice: "", stock: "", description: "",
  images: [""], features: [""], tags: [], sku: "",
};

export default function ProductForm({ product, onSave, onClose }) {
  const [form, setForm] = useState(product ? {
    ...product,
    price: String(product.price),
    originalPrice: String(product.originalPrice),
    stock: String(product.stock),
    images: [...product.images],
    features: [...product.features],
  } : { ...EMPTY });
  const [errors, setErrors] = useState({});
  const isEdit = !!product;

  const set = (key, val) => setForm(p => ({ ...p, [key]: val }));

  const validate = () => {
    const e = {};
    if (!form.name.trim())        e.name = "Required";
    if (!form.brand.trim())       e.brand = "Required";
    if (isNaN(+form.price) || +form.price <= 0) e.price = "Enter a valid price";
    if (isNaN(+form.stock) || +form.stock < 0)  e.stock = "Enter valid stock";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSave({
      ...form,
      price:         parseFloat(form.price),
      originalPrice: parseFloat(form.originalPrice || form.price),
      stock:         parseInt(form.stock),
      images:        form.images.filter(Boolean),
      features:      form.features.filter(Boolean),
    });
  };

  const toggleTag = (tag) =>
    set("tags", form.tags.includes(tag) ? form.tags.filter(t => t !== tag) : [...form.tags, tag]);

  const updateList = (key, index, val) => {
    const arr = [...form[key]];
    arr[index] = val;
    set(key, arr);
  };
  const addListItem = (key) => set(key, [...form[key], ""]);
  const removeListItem = (key, index) => set(key, form[key].filter((_, i) => i !== index));

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-10 bg-black/50 overflow-y-auto">
      <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <h2 className="font-display font-bold text-xl">
            {isEdit ? "Edit Product" : "Add New Product"}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
          {/* Name / Brand */}
          <div className="grid grid-cols-2 gap-4">
            <Field label="Product Name *" error={errors.name}>
              <input value={form.name} onChange={e => set("name", e.target.value)}
                     className="input-field" placeholder="Sony WH-1000XM5..." />
            </Field>
            <Field label="Brand *" error={errors.brand}>
              <input value={form.brand} onChange={e => set("brand", e.target.value)}
                     className="input-field" placeholder="Sony, Apple..." />
            </Field>
          </div>

          {/* Category / SKU */}
          <div className="grid grid-cols-2 gap-4">
            <Field label="Category">
              <select value={form.category} onChange={e => set("category", e.target.value)}
                      className="input-field">
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="SKU">
              <input value={form.sku} onChange={e => set("sku", e.target.value)}
                     className="input-field" placeholder="ABC-123" />
            </Field>
          </div>

          {/* Price / Stock */}
          <div className="grid grid-cols-3 gap-4">
            <Field label="Price ($) *" error={errors.price}>
              <input type="number" step="0.01" value={form.price}
                     onChange={e => set("price", e.target.value)}
                     className="input-field" placeholder="99.99" />
            </Field>
            <Field label="Original Price ($)">
              <input type="number" step="0.01" value={form.originalPrice}
                     onChange={e => set("originalPrice", e.target.value)}
                     className="input-field" placeholder="129.99" />
            </Field>
            <Field label="Stock *" error={errors.stock}>
              <input type="number" value={form.stock}
                     onChange={e => set("stock", e.target.value)}
                     className="input-field" placeholder="50" />
            </Field>
          </div>

          {/* Description */}
          <Field label="Description">
            <textarea value={form.description} onChange={e => set("description", e.target.value)}
                      rows={3} className="input-field resize-none"
                      placeholder="Brief product description..." />
          </Field>

          {/* Images */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Image URLs
            </label>
            {form.images.map((img, i) => (
              <div key={i} className="flex gap-2 mb-2">
                <input value={img} onChange={e => updateList("images", i, e.target.value)}
                       className="input-field" placeholder="https://images.unsplash.com/..." />
                {form.images.length > 1 && (
                  <button type="button" onClick={() => removeListItem("images", i)}
                          className="p-2 text-red-400 hover:text-red-600">
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            ))}
            <button type="button" onClick={() => addListItem("images")}
                    className="text-sm text-brand-600 hover:text-brand-700 flex items-center gap-1 font-medium">
              <Plus size={14} /> Add image
            </button>
          </div>

          {/* Features */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Features</label>
            {form.features.map((f, i) => (
              <div key={i} className="flex gap-2 mb-2">
                <input value={f} onChange={e => updateList("features", i, e.target.value)}
                       className="input-field" placeholder="Feature description..." />
                {form.features.length > 1 && (
                  <button type="button" onClick={() => removeListItem("features", i)}
                          className="p-2 text-red-400 hover:text-red-600">
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            ))}
            <button type="button" onClick={() => addListItem("features")}
                    className="text-sm text-brand-600 hover:text-brand-700 flex items-center gap-1 font-medium">
              <Plus size={14} /> Add feature
            </button>
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
            <div className="flex gap-2">
              {["bestseller", "deal", "new"].map(tag => (
                <button key={tag} type="button" onClick={() => toggleTag(tag)}
                        className={`badge capitalize transition-colors
                                    ${form.tags.includes(tag)
                                      ? "bg-brand-400 text-navy-900"
                                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </form>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t bg-gray-50 rounded-b-2xl">
          <button onClick={onClose} className="btn-ghost">Cancel</button>
          <button onClick={handleSubmit} className="btn-primary">
            {isEdit ? "Save Changes" : "Add Product"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children, error }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
      {children}
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}

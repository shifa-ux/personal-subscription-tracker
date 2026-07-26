import { useState } from "react";

function SubscriptionForm({ onAdd }) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !name.trim() ||
      !amount ||
      Number(amount) <= 0 ||
      !category.trim()
    ) {
      return;
    }

    onAdd(name.trim(), amount, category.trim());

    setName("");
    setAmount("");
    setCategory("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <h2 className="text-xl font-semibold text-slate-900">
        Add Subscription
      </h2>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        <input
          type="text"
          placeholder="Subscription Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="rounded-lg border border-slate-300 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
        />

        <input
          type="number"
          step="0.01"
          min="0.01"
          placeholder="Monthly Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="rounded-lg border border-slate-300 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-lg border border-slate-300 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <button
        type="submit"
        className="mt-5 rounded-lg bg-blue-700 px-5 py-3 font-medium text-white transition hover:bg-blue-800"
      >
        Add Subscription
      </button>
    </form>
  );
}

export default SubscriptionForm;
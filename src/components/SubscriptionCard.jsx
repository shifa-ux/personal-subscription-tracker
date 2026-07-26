import { useState } from "react";

function SubscriptionCard({ subscription, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(subscription.name);
  const [amount, setAmount] = useState(subscription.amount);

  const handleUpdate = (e) => {
    e.preventDefault();

    if (!name.trim() || !amount || Number(amount) <= 0) {
      return;
    }

    onUpdate(subscription.id, name.trim(), amount);
    setIsEditing(false);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      {isEditing ? (
        <form onSubmit={handleUpdate}>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mb-3 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-800 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          />

          <input
            type="number"
            step="0.01"
            min="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="mb-3 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-800 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          />

          <div className="flex gap-2">
            <button
              type="submit"
              className="rounded-lg bg-blue-700 px-4 py-2 text-white transition hover:bg-blue-800"
            >
              Save
            </button>

            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="rounded-lg bg-slate-200 px-4 py-2 text-slate-700 transition hover:bg-slate-300"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <>
          <h3 className="text-xl font-semibold text-slate-900">
            {subscription.name}
          </h3>

          <p className="mt-2 inline-block rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
            {subscription.category}
          </p>

          <p className="mt-4 text-lg font-bold text-slate-900">
            ${subscription.amount.toFixed(2)} / month
          </p>

          <div className="mt-5 flex gap-2">
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="rounded-lg bg-blue-700 px-4 py-2 text-white transition hover:bg-blue-800"
            >
              Edit
            </button>

            <button
              type="button"
              onClick={() => onDelete(subscription.id)}
              className="rounded-lg bg-red-600 px-4 py-2 text-white transition hover:bg-red-700"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default SubscriptionCard;
function HeaderSummary({ total }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-medium text-slate-500">
        Total Monthly Spend
      </p>
      <h2 className="mt-2 text-3xl font-bold text-slate-900">
        ${total.toFixed(2)}
      </h2>
    </div>
  );
}

export default HeaderSummary;
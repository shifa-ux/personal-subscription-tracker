import SubscriptionCard from "./SubscriptionCard";

function SubscriptionList({ subscriptions, onDelete, onUpdate }) {
  if (subscriptions.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-slate-500">
          No subscriptions added yet.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {subscriptions.map((item) => (
        <SubscriptionCard
          key={item.id}
          subscription={item}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
}

export default SubscriptionList;
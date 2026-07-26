import { useState } from "react";
import HeaderSummary from "./components/HeaderSummary";
import SubscriptionForm from "./components/SubscriptionForm";
import SubscriptionList from "./components/SubscriptionList";

function App() {
  const [subscriptions, setSubscriptions] = useState([]);

  const addSubscription = (name, amount, category) => {
    const newItem = {
      id: Date.now(),
      name,
      amount: Number(amount),
      category,
    };

    setSubscriptions([...subscriptions, newItem]);
  };

  const deleteSubscription = (id) => {
    setSubscriptions(
      subscriptions.filter((item) => item.id !== id)
    );
  };

  const updateSubscription = (id, name, amount) => {
    setSubscriptions(
      subscriptions.map((item) =>
        item.id === id
          ? { ...item, name, amount: Number(amount) }
          : item
      )
    );
  };

  const totalMonthlySpend = subscriptions.reduce(
    (total, item) => total + item.amount,
    0
  );

  return (
    <div className="min-h-screen bg-slate-100">
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Personal Subscription Tracker
          </h1>

          <p className="mt-2 text-slate-500">
            Keep track of your monthly subscriptions and spending.
          </p>
        </header>

        <div className="space-y-6">
          <HeaderSummary total={totalMonthlySpend} />

          <SubscriptionForm onAdd={addSubscription} />

          <SubscriptionList
            subscriptions={subscriptions}
            onDelete={deleteSubscription}
            onUpdate={updateSubscription}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
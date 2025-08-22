export default function OrdersPage() {
  const orders = [
    { type: "Labs", text: "CBC, CMP, Mg, PO4, LDH" },
    { type: "Imaging", text: "CXR if febrile / resp symptoms" },
    { type: "Meds", text: "PPI, antiemetics, analgesia" },
  ];
  return (
    <section className="p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Inpatient • Orders</h1>
      <ul className="space-y-2">
        {orders.map((o,i) => (
          <li key={i} className="rounded-xl border p-3">
            <span className="font-medium">{o.type}:</span> {o.text}
          </li>
        ))}
      </ul>
    </section>
  );
}

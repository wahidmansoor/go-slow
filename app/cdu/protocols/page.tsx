export default function ProtocolsPage() {
  const protocols = ["FOLFOX", "FOLFIRI", "EC (Breast)", "R-CHOP", "Pembrolizumab + EV"];
  return (
    <section className="p-6 space-y-4">
      <h1 className="text-2xl font-semibold">CDU • Protocols</h1>
      <ul className="list-disc pl-6">
        {protocols.map(p => (<li key={p} className="py-1">{p}</li>))}
      </ul>
    </section>
  );
}

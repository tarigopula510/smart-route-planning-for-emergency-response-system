function DispatchPanel({ data }) {

  if (!data) return null;

  return (
    <div className="card">

      <h2>🚨 Emergency Dispatch</h2>

      <h3>🚑 Ambulances</h3>
      {data.ambulances.map(a =>
        <p key={a.id}>{a.id}</p>
      )}

      <h3>🚒 Fire Engines</h3>
      {data.fire_engines.map(f =>
        <p key={f.id}>{f.id}</p>
      )}

      <h3>🚓 Police Units</h3>
      {data.police.map(p =>
        <p key={p.id}>{p.id}</p>
      )}

    </div>
  );
}

export default DispatchPanel;
const { useMemo, useState } = React;

const sampleBuildings = [
  { id: 1, name: "Apex Tower", city: "Seattle", floors: 42 },
  { id: 2, name: "Harbor Point", city: "Boston", floors: 28 },
  { id: 3, name: "Summit Plaza", city: "Denver", floors: 35 },
  { id: 4, name: "Riverfront Center", city: "Chicago", floors: 31 },
  { id: 5, name: "Sunset Atrium", city: "San Diego", floors: 19 },
  { id: 6, name: "Northlight Hub", city: "Portland", floors: 24 },
  { id: 7, name: "Metro Square", city: "Dallas", floors: 27 },
  { id: 8, name: "Oakline Offices", city: "Atlanta", floors: 22 },
];

function App() {
  const [query, setQuery] = useState("");

  const filteredBuildings = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return sampleBuildings;

    return sampleBuildings.filter((building) =>
      building.name.toLowerCase().includes(trimmed)
    );
  }, [query]);

  return (
    <main className="page">
      <section className="panel">
        <h1>Building Directory</h1>
        <p className="subtitle">Filter by building name.</p>

        <label htmlFor="nameFilter" className="label">
          Search name
        </label>
        <input
          id="nameFilter"
          className="input"
          type="text"
          placeholder="Type part of a name, e.g. Tower"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <p className="resultCount">
          Showing {filteredBuildings.length} of {sampleBuildings.length}
        </p>

        <ul className="list">
          {filteredBuildings.map((building) => (
            <li key={building.id} className="card">
              <h2>{building.name}</h2>
              <p>{building.city}</p>
              <span>{building.floors} floors</span>
            </li>
          ))}
        </ul>

        {filteredBuildings.length === 0 && (
          <div className="emptyState">No buildings matched your filter.</div>
        )}
      </section>
    </main>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);

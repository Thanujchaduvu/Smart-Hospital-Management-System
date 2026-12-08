export default function DataTable({ columns, rows, loading, error, empty = "No records yet." }) {
  if (loading) return <p role="status">Loading…</p>;
  if (error) return <p role="alert" className="hospital-error">{error}</p>;
  if (!rows.length) return <p className="hospital-panel hospital-subtitle">{empty}</p>;

  return (
    <div className="hospital-table">
      <table className="w-full text-left text-sm">
        <thead>
          <tr>{columns.map(({ key, title }) => <th scope="col" key={key}>{title}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map(({ key, render }) => (
                <td key={key}>{render ? render(row) : row[key] ?? "—"}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

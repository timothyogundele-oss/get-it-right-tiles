export type TableColumn = { key: string; label: string };
export type TableRow = Record<string, string | number | React.ReactNode>;

export function DataTable({
  caption,
  columns,
  rows,
  source,
}: {
  caption: string;
  columns: readonly TableColumn[];
  rows: readonly TableRow[];
  source: string;
}) {
  return <div>
    <table className="compendium-table w-full border-collapse text-left text-sm [font-variant-numeric:tabular-nums]"><caption className="mb-4 text-left font-display text-2xl">{caption}</caption><thead className="border-y border-foreground/40"><tr>{columns.map((column) => <th key={column.key} scope="col" className="px-3 py-3 font-medium">{column.label}</th>)}</tr></thead><tbody>{rows.map((row, index) => <tr key={index} className="border-b border-border">{columns.map((column) => <td key={column.key} data-label={column.label} className="px-3 py-3">{row[column.key]}</td>)}</tr>)}</tbody></table>
    <p className="mt-3 text-xs text-muted-foreground">{source}</p>
  </div>;
}

export function PrintButton() {
  return <button type="button" onClick={() => window.print()} className="print-hide border border-border px-4 py-2 text-xs uppercase tracking-[0.14em] transition-colors hover:border-foreground">Print this page</button>;
}

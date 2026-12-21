export function Pair({ title, value }: { title: string; value: string }) {
  return (
    <div className="flex justify-between gap-3">
      <span>{title}</span>
      <strong className="text-right">{value}</strong>
    </div>
  );
}

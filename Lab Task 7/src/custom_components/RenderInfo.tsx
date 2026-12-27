type RenderInfoProps = {
  label: string;
};

export default function RenderInfo({ label }: RenderInfoProps) {
  const renderedAt = new Date().toLocaleString();

  return (
    <div className="mb-6 rounded-xl border border-zinc-200 bg-white p-4 text-sm shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <p className="font-semibold text-brand">{label}</p>
      <p className="mt-1 text-zinc-600 dark:text-slate-300">
        Rendered at: <span className="font-mono">{renderedAt}</span>
      </p>
    </div>
  );
}

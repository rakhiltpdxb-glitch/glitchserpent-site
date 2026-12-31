export function workedExample(
  worked: Record<string, [string, string][]>,
  id: string
) {
  if (!Object.hasOwn(worked, id)) return null;
  return (
    <div className="reader-board">
      <ol className="study-work">
        {worked[id].map(([label, value], i) => (
          <li key={label}>
            <b>{i + 1}</b>
            <div>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

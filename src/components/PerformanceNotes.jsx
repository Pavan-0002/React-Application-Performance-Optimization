export default function PerformanceNotes() {
  return (
    <aside className="notes">
      <h2>Optimization techniques demonstrated</h2>
      <ul>
        <li><strong>React.memo:</strong> memoizes TodoItem renders when props stay the same.</li>
        <li><strong>useMemo:</strong> caches the filtered task list and pending count until dependencies change.</li>
        <li><strong>useCallback:</strong> keeps callback references stable for memoized child components.</li>
        <li><strong>Lazy loading:</strong> PerformanceNotes is loaded only when requested.</li>
        <li><strong>Functional state updates:</strong> updates derive from the current state safely.</li>
      </ul>
    </aside>
  );
}

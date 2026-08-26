# React Application Performance Optimization

## 1. Introduction

Performance optimization in React applications focuses on reducing unnecessary work during rendering, keeping interactions responsive, and loading only what the user needs. Optimizing a React application is not about adding memoization everywhere; it is about identifying measurable bottlenecks and applying the smallest technique that addresses them.

## 2. Why React Performance Matters

Poor rendering performance can cause:
- Slower interactions
- Unnecessary component re-renders
- Higher CPU usage
- Longer initial loads
- Poor experiences on lower-powered devices

A good optimization process starts with measurement rather than assumptions.

## 3. Common Performance Bottlenecks

Typical causes include:
- Rendering large lists unnecessarily
- Expensive calculations repeated on every render
- Unstable callback or object references
- Loading large features before they are needed
- Unnecessary state updates
- Effects that trigger repeated work

## 4. React.memo

`React.memo` can skip rendering a function component when its props have not changed.

Example:

```jsx
import { memo } from "react";

const TodoItem = memo(function TodoItem({ todo, onToggle }) {
  return <li>{todo.text}</li>;
});
```

This is most useful when a child component re-renders frequently even though its props remain stable.

## 5. useMemo

`useMemo` caches the result of a calculation until one of its dependencies changes.

Example:

```jsx
const filteredTodos = useMemo(() => {
  return todos.filter((todo) =>
    todo.text.toLowerCase().includes(search.toLowerCase())
  );
}, [todos, search]);
```

It can help when the calculation is expensive and repeated often. It should not be added automatically to every calculation.

## 6. useCallback

`useCallback` memoizes a function reference until its dependencies change.

Example:

```jsx
const toggleTodo = useCallback((id) => {
  setTodos((current) =>
    current.map((todo) =>
      todo.id === id
        ? { ...todo, completed: !todo.completed }
        : todo
    )
  );
}, []);
```

This can be valuable when a callback is passed to a memoized child and stable function identity helps prevent unnecessary renders.

## 7. Code Splitting and Lazy Loading

Code splitting allows application code to be divided into smaller chunks. React's `lazy()` can defer loading of a component until it is rendered.

Example:

```jsx
const PerformanceNotes = lazy(
  () => import("./components/PerformanceNotes")
);
```

It is then rendered inside `Suspense`:

```jsx
<Suspense fallback={<p>Loading...</p>}>
  <PerformanceNotes />
</Suspense>
```

In this project, the optimization notes are loaded only when the user chooses to display them.

## 8. Performance Profiling

React DevTools provides a Profiler for measuring rendering behavior. A useful workflow is:

1. Record a representative interaction.
2. Identify components that render frequently.
3. Check commit durations.
4. Determine whether renders are necessary.
5. Apply one optimization.
6. Record the same interaction again.
7. Compare the results.

A screenshot of the Profiler before and after optimization should be taken from the real project if the assignment requires visual evidence.

## 9. Case Study: Optimized Todo List

The practical project uses 120 Todo items to make rendering behavior easier to observe.

The application includes:
- Search filtering
- Todo completion
- Todo deletion
- A pending-task calculation
- A lazily loaded optimization-notes panel

### Optimizations used

1. `React.memo` on `TodoItem`
2. `useMemo` for filtered tasks
3. `useMemo` for the pending count
4. `useCallback` for toggle/delete handlers
5. `lazy()` + `Suspense` for optional content
6. Functional state updates

## 10. Before vs. After Analysis

### Before Optimization

A typical less-optimized implementation might:
- Recalculate filtered results on every render.
- Recreate callback functions on every parent render.
- Allow every TodoItem to re-render unnecessarily.
- Load optional UI code during the initial render.

### After Optimization

The project changes those areas by:
- Memoizing the filtering calculation.
- Keeping callbacks stable with `useCallback`.
- Wrapping TodoItem with `React.memo`.
- Loading PerformanceNotes on demand.

The actual improvement should be measured in React DevTools Profiler rather than claimed from source code alone.

## 11. Practical Testing Procedure

Run the application:

```bash
npm install
npm run dev
```

Then:

1. Open the application.
2. Record a search interaction in React DevTools Profiler.
3. Toggle several todos.
4. Record the same interaction again.
5. Compare component render behavior and commit durations.
6. Open Optimization Notes and observe the lazy-loaded component.

## 12. Best Practices

- Profile before optimizing.
- Optimize expensive work rather than trivial code.
- Keep dependency arrays correct.
- Avoid premature memoization.
- Keep list keys stable.
- Use virtualization for very large lists when necessary.
- Split large features when they are not needed immediately.
- Keep state as local as practical.
- Measure after each meaningful change.

## 13. Conclusion

React performance optimization is a measurement-driven process. `React.memo`, `useMemo`, `useCallback`, and code splitting are useful tools, but they should be applied when profiling or application structure shows a real need.

The Todo List case study demonstrates how these techniques can be combined in a small React project. The project is intentionally simple enough to understand while containing enough repeated work to make profiling and optimization meaningful.

## 14. References

- React Documentation: https://react.dev/learn
- React `memo`: https://react.dev/reference/react/memo
- React `useMemo`: https://react.dev/reference/react/useMemo
- React `useCallback`: https://react.dev/reference/react/useCallback
- React `lazy`: https://react.dev/reference/react/lazy
- React DevTools: https://react.dev/learn/react-developer-tools

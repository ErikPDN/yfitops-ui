const BARS = [
  [0.9, 0.1],
  [0.7, 0.5],
  [1.1, 0.3],
  [0.8, 0.8],
  [1.0, 0.2],
  [0.6, 0.6],
  [1.2, 0.4],
  [0.75, 0.9],
  [0.95, 0.7],
  [0.85, 0.15],
]; // [duração, atraso] em segundos

export const AnimatedEqualizer = () => (
  <div aria-hidden className="flex w-full h-48 items-end gap-1 bg-surface">
    {BARS.map(([duration, delay], i) => (
      <div
        key={i}
        className="h-full flex-1 origin-bottom animate-equalizer rounded-t-md bg-accent motion-reduce:animate-none motion-reduce:scale-y-50"
        style={{
          animationDuration: `${duration}s`,
          animationDelay: `-${delay}s`,
        }}
      />
    ))}
  </div>
);

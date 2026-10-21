/** The stress run's real curve: throughput (req/s) flattens at ~27 while the 95th percentile keeps climbing. */
const USERS = [20, 50, 100, 150, 200];
const X = [40, 98, 196, 293, 390];
const y = (v: number) => 180 - (v / 32) * 140; // both series share a 0–32 scale (req/s and seconds)
const line = (values: number[]) => values.map((v, i) => `${i ? 'L' : 'M'}${X[i]} ${y(v).toFixed(1)}`).join(' ');

const RPS = [16.6, 23.6, 26.6, 27.1, 28.7];
const P95 = [3.1, 7.7, 13.3, 20.3, 31.6];

export function LoadCurveIllustration() {
  return (
    <svg viewBox="0 0 420 224" role="presentation">
      <path className="s a" d="M40 12 H58" />
      <text className="t" x="64" y="16">req/s</text>
      <path className="s x" d="M118 12 H136" />
      <text className="t" x="142" y="16">p95 seconds</text>

      <path className="s m" d="M40 180 H390" />
      <path className="s m" d={`M40 ${y(27).toFixed(1)} H390`} strokeDasharray="4 6" />
      <text className="t" x="40" y={y(27) - 8}>ceiling ~27 req/s</text>

      <path className="s m" d="M293 34 V180" />
      <text className="t ink" x="287" y="170" textAnchor="end">breaking point</text>

      <path className="s a" d={line(RPS)} />
      <path className="s x" d={line(P95)} />
      {X.map((x, i) => (
        <g key={x}>
          <circle className="dot-a" cx={x} cy={y(RPS[i])} r="3.5" />
          <circle className="dot-x" cx={x} cy={y(P95[i])} r="3.5" />
          <text className="t" x={x} y="200" textAnchor="middle">{USERS[i]}</text>
        </g>
      ))}
      <text className="t" x="390" y="218" textAnchor="end">concurrent users</text>
    </svg>
  );
}

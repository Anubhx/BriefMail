import Play from "./Play";

const STEPS = [
  { x: 170, name: "Rules", mail: "Your OTP is 482913", to: "otp" },
  { x: 480, name: "Classifier", mail: "Design sync moved to 4pm", to: "meetings" },
  { x: 790, name: "Gemini", mail: "Following up on our chat", to: "career" },
];
const at = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function CascadeFlow() {
  return (
    <Play className="mb-12">
      <div className="overflow-x-auto">
        <svg viewBox="0 0 960 250" className="w-full min-w-[640px]" role="img" aria-label="Three example emails, each sorted at the first stage that can decide: rules, classifier, then Gemini">
          <path className="m-draw" style={{ ...at(0), animationDuration: "1.8s" }} pathLength={1} d="M55 60H905" stroke="var(--border)" strokeWidth="2" fill="none" />
          {STEPS.map((step, i) => (
            <g key={step.name}>
              <rect x={step.x - 80} y="34" width="160" height="52" rx="8" fill="var(--canvas)" stroke="var(--text-3)" />
              <text x={step.x} y="66" textAnchor="middle" fontSize="18" fill="var(--text)">{step.name}</text>
              <path className="m-draw" style={at(900 + i * 700)} pathLength={1} d={`M${step.x} 86V150`} stroke="var(--accent)" strokeWidth="2.5" fill="none" />
              <g className="m-rise" style={at(1500 + i * 700)}>
                <rect x={step.x - 115} y="150" width="230" height="74" rx="8" fill="var(--canvas)" stroke="var(--border)" />
                <text x={step.x} y="180" textAnchor="middle" fontSize="15" fill="var(--text)">{step.mail}</text>
                <text x={step.x} y="206" textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--accent)">{step.to}</text>
              </g>
            </g>
          ))}
        </svg>
      </div>
    </Play>
  );
}

import {
  Activity,
  Camera,
  Database,
  Heart,
  Image as ImageIcon,
  Layers,
  MessageCircle,
  Smile,
  Users,
  Waves,
} from "lucide-react";
import { modelScores, missed } from "@/data/thesis";
import type { Project } from "@/data/projects";

function SocialVisual() {
  return (
    <div className="visual-inner" aria-hidden="true">
      <div className="composer">
        <div className="composer-bar">
          <span className="post-logo">
            <Layers />
          </span>
          Postify <span className="dots">•••</span>
        </div>
        <div className="composer-input">
          <div className="avatar" />
          What’s on your mind?
        </div>
        <div className="composer-actions">
          <ImageIcon />
          <Camera />
          <Smile />
          <span>Post</span>
        </div>
      </div>
      <div className="data-tile">
        <Database />
        PostgreSQL
      </div>
      <div className="social-tile">
        <Heart />
        <MessageCircle />
        <Users />
      </div>
      <div className="concept">Interface concept</div>
    </div>
  );
}

function ClinicVisual() {
  return (
    <div className="visual-inner">
      <div className="model-panel">
        <div className="panel-title">
          <Activity aria-hidden="true" />
          Baseline comparison
        </div>
        <div className="panel-subtitle">ROC-AUC · Random split</div>
        <div className="panel-values">
          {modelScores.map(([name, value]) => (
            <div key={name}>
              <div className="flex items-center justify-between">
                <span>{name}</span>
                <b>{value.toFixed(3)}</b>
              </div>
              <div className="bar-track">
                <i style={{ width: value * 100 + "%" }} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="donut-panel">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="43" fill="none" stroke="#1b3853" strokeWidth="9" />
          <circle
            cx="50"
            cy="50"
            r="43"
            fill="none"
            stroke="#54e3ee"
            strokeWidth="9"
            pathLength="100"
            strokeDasharray={missed + " 100"}
            transform="rotate(-90 50 50)"
          />
        </svg>
        <b>{missed}%</b>
        <span>No-shows</span>
      </div>
    </div>
  );
}

function SleepVisual() {
  return (
    <div className="visual-inner" aria-hidden="true">
      <svg className="night" viewBox="0 0 600 390" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="moon-paint" x1="0" x2=".8" y1="0" y2="1">
            <stop stopColor="#f3f5ff" />
            <stop offset="1" stopColor="#ad90ff" />
          </linearGradient>
          <linearGradient id="waves-paint">
            <stop stopColor="#5357ed" />
            <stop offset=".5" stopColor="#e9b5ff" />
            <stop offset="1" stopColor="#887bff" />
          </linearGradient>
        </defs>
        {Array.from({ length: 64 }, (_, i) => (
          <circle
            key={i}
            cx={(i * 73 + 9) % 593}
            cy={(i * 113 + 8) % 270}
            r={i % 4 === 1 ? 1.6 : 0.88}
            fill="#eee7ff"
            opacity={i % 4 === 1 ? 0.75 : 0.38}
          />
        ))}
        {[96, 132, 168].map((r) => (
          <circle
            key={r}
            cx="300"
            cy="164"
            r={r}
            stroke="#baafff"
            opacity=".14"
            fill="none"
            strokeDasharray={r === 132 ? "3 6" : "none"}
          />
        ))}
        <path
          d="M321 100A68 68 0 1 0 365 195A74 74 0 0 1 321 100"
          fill="url(#moon-paint)"
          className="moon"
        />
        <path
          d="M357 107 Q357 128 378 128 Q357 128 357 149 Q357 128 336 128 Q357 128 357 107"
          fill="#faf7ff"
        />
        <path
          d="M228 115 Q228 126 239 126 Q228 126 228 137 Q228 126 217 126 Q228 126 228 115"
          fill="#d9daff"
        />
        <g fill="none" stroke="url(#waves-paint)" strokeWidth="1.1">
          {Array.from({ length: 36 }, (_, i) => (
            <path
              key={i}
              d={`M-12 ${232 + i * 4} C 130 ${122 + i * 8}, 196 ${397 - i * 3}, 318 ${286 + i * 0.4} S 506 ${211 + i * 5}, 625 ${277 + i * 2.7}`}
              opacity={0.88 - i * 0.021}
            />
          ))}
        </g>
      </svg>
      <span className="signal-label">
        <Waves />
        Sleep health
      </span>
    </div>
  );
}

export function ProjectVisual({ project }: { project: Project }) {
  return (
    <div className={"project-visual " + project.visual}>
      {project.visual === "social" ? (
        <SocialVisual />
      ) : project.visual === "clinic" ? (
        <ClinicVisual />
      ) : project.visual === "sleep" ? (
        <SleepVisual />
      ) : (
        <div className="generic-flow">
          {project.flow.map((stage) => (
            <span key={stage.label}>{stage.label}</span>
          ))}
        </div>
      )}
    </div>
  );
}

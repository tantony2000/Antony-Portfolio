"use client";

import { useState } from "react";
import { Activity, Layers } from "lucide-react";
import { charts } from "@/data/thesis";
import type { Stage } from "@/data/projects";

export function Pipeline({ flow }: { flow: Stage[] }) {
  const [selected, setSelected] = useState(0);
  return (
    <figure className="pipeline">
      <figcaption className="flex items-center gap-2">
        <Layers size={18} /> Explore each stage
      </figcaption>
      <ol aria-label="Processing stages">
        {flow.map(({ label, detail }, index) => (
          <li key={label}>
            <button
              type="button"
              aria-pressed={selected === index}
              aria-controls="stage-detail"
              onClick={() => setSelected(index)}
            >
              <strong>{label}</strong>
              <span>{detail}</span>
            </button>
          </li>
        ))}
      </ol>
      <div id="stage-detail" aria-live="polite">
        <p key={selected}>{flow[selected].body}</p>
      </div>
    </figure>
  );
}

export function ThesisCharts() {
  const [index, setIndex] = useState(0);
  const chart = charts[index];
  return (
    <div className="research">
      <h2>What changed under closer testing?</h2>
      <div className="filters" role="group" aria-label="Select analysis">
        {charts.map((c, i) => (
          <button key={c.name} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}>
            {c.name}
          </button>
        ))}
      </div>
      <figure className="research-plot" aria-live="polite">
        <figcaption>
          <Activity size={21} />
          {chart.title}
        </figcaption>
        <p>{chart.unit}</p>
        <dl key={index}>
          {chart.data.map(([label, score]) => (
            <div className="chart-row" key={label}>
              <dt>{label}</dt>
              <dd>
                <span className="bar-track">
                  <i style={{ width: score * 100 + "%" }} />
                </span>
                {score.toFixed(3)}
              </dd>
            </div>
          ))}
        </dl>
        <p>{chart.note}</p>
        <small>{chart.source} · TU Dublin MSc, 2026</small>
      </figure>
    </div>
  );
}

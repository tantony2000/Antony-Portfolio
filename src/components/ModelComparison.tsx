"use client";

import { useState } from "react";
import { Activity, ChevronDown } from "lucide-react";
import { modelNames, benchmarks, experiments } from "@/data/thesis";

export function ModelComparison() {
  const [method, setMethod] = useState(0);
  const [metric, setMetric] = useState(0);
  const item = experiments[method];
  const measure = benchmarks[metric];
  const scores = item.scores[metric];
  const best = metric === 2 ? Math.min(...scores) : Math.max(...scores);

  return (
    <figure className="benchmark">
      <figcaption>
        <Activity size={21} aria-hidden="true" />
        Compare models
      </figcaption>
      <div className="filters" role="group" aria-label="Evaluation metric">
        {benchmarks.map(({ title }, i) => (
          <button type="button" key={title} aria-pressed={metric === i} onClick={() => setMetric(i)}>
            {title}
          </button>
        ))}
      </div>
      <label className="method-picker">
        <span>Training method</span>
        <span className="select-wrap">
          <select value={method} onChange={(e) => setMethod(Number(e.target.value))}>
            {experiments.map(({ method }, i) => (
              <option key={method} value={i}>
                {method}
              </option>
            ))}
          </select>
          <ChevronDown size={16} aria-hidden="true" />
        </span>
      </label>
      <div aria-live="polite" aria-atomic="true">
        <dl className="scores" aria-label={measure.title + " with " + item.method}>
          {modelNames.map((name, i) => (
            <div key={name} data-leading={scores[i] === best}>
              <dt>
                {name}
                {scores[i] === best && <span className="sr-only">, best for this metric</span>}
              </dt>
              <dd>
                <span className="bar-track" aria-hidden="true">
                  <i style={{ width: scores[i] * 100 + "%" }} />
                </span>
                <b>{scores[i].toFixed(3)}</b>
              </dd>
            </div>
          ))}
        </dl>
        <p>{measure.note}</p>
      </div>
      <small>Thesis table 4.1 · Stratified 70/30 split</small>
    </figure>
  );
}

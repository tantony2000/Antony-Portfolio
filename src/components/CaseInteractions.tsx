"use client";

import { useState } from "react";
import { Activity, Heart, Moon, FileText, UserRound, Wind } from "lucide-react";

export function SocialModel() {
  const [liked, setLiked] = useState(false);
  return (
    <figure className="relation-demo">
      <figcaption>How a like connects two records</figcaption>
      <div className="sample-post">
        <div>
          <small>Sample post · Interactive concept</small>
          <p>What changes in the database when you tap the heart?</p>
        </div>
        <button
          type="button"
          className="like-control"
          aria-pressed={liked}
          onClick={() => setLiked((v) => !v)}
          aria-label={liked ? "Unlike this post" : "Like this post"}
          aria-controls="like-diagram"
        >
          <Heart size={20} aria-hidden="true" fill={liked ? "currentColor" : "none"} />
          {liked ? "Unlike" : "Like"}
        </button>
      </div>
      <div className="relationship-flow" id="like-diagram" data-liked={liked}>
        <div>
          <UserRound />
          <strong>Account</strong>
          <small>Who reacted</small>
        </div>
        <span aria-hidden="true" />
        <div>
          <Heart fill={liked ? "currentColor" : "none"} />
          <strong>Like</strong>
          <small>{liked ? "Linked" : "No link"}</small>
        </div>
        <span aria-hidden="true" />
        <div>
          <FileText />
          <strong>Post</strong>
          <small>What they liked</small>
        </div>
      </div>
      <p role="status">
        {liked
          ? "The like now links this account to this post. Other accounts can create their own links to the same post."
          : "The account and post exist independently. Removing a like keeps both records intact."}
      </p>
      <small>This demo runs in your browser and doesn’t change any Postify data.</small>
    </figure>
  );
}

const methods = [
  {
    label: "Global SHAP",
    title: "Which inputs mattered across the dataset?",
    text: "I looked at the size of each feature’s contribution across records. Sleep duration, activity and stress stood out when estimating sleep quality.",
  },
  {
    label: "Local SHAP",
    title: "What moved one prediction?",
    text: "I compared the prediction for a single record with the model’s starting value. The individual feature contributions show which inputs pushed the estimate higher or lower.",
  },
  {
    label: "LIME",
    title: "Would a simpler model tell a similar story?",
    text: "I used LIME to fit a simpler explanation around one example. I could then compare the features it highlighted with those from the local SHAP explanation.",
  },
];

export function SleepFactors() {
  const [method, setMethod] = useState(0);
  return (
    <figure className="relationships factors">
      <figcaption>Patterns in predicted sleep quality</figcaption>
      <div className="relationship-flow">
        <div>
          <Moon />
          <strong>Longer sleep</strong>
          <small>Higher prediction</small>
        </div>
        <div>
          <Activity />
          <strong>More activity</strong>
          <small>Higher prediction</small>
        </div>
        <div>
          <Wind />
          <strong>More stress</strong>
          <small>Lower prediction</small>
        </div>
      </div>
      <p>These are overall directions. Each feature’s contribution varies between records.</p>
      <div className="filters" role="group" aria-label="Explanation method">
        {methods.map((m, i) => (
          <button key={m.label} type="button" aria-pressed={method === i} onClick={() => setMethod(i)}>
            {m.label}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="explanation">
        <h3>{methods[method].title}</h3>
        <p>{methods[method].text}</p>
      </div>
    </figure>
  );
}

import Image from "next/image";
import { Plus } from "lucide-react";

export function ModelExplanation() {
  return (
    <details className="shap">
      <summary>
        <Plus size={19} />
        View the original SHAP feature ranking
      </summary>
      <figure>
        <a target="_blank" rel="noreferrer" href="/images/feature-importance.png">
          <Image
            src="/images/feature-importance.png"
            width={832}
            height={622}
            unoptimized
            alt="Open the original chart. Mean absolute SHAP ranked appointment year first, followed by month, days since entry, hour, average temperature, specialty, city, maximum temperature, age, average rain, maximum rain and disability."
          />
        </a>
        <figcaption>
          Thesis figure 5.2 · Global importance from a sample of 300 appointments. Longer bars show
          larger average contributions, regardless of which way each feature moved the prediction.
        </figcaption>
      </figure>
    </details>
  );
}

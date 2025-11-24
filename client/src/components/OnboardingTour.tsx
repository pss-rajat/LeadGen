// client/src/components/OnboardingTour.tsx
import React, { useState } from "react";

export type TourStep = {
  id: string;
  title: string;
  body: string;
  hint?: string; // small action hint
};

const DEFAULT_STEPS: TourStep[] = [
  {
    id: "search",
    title: "Search Leads",
    body: "Enter a product, description and region and click Search. One search consumes 1 credit and returns up to 100 leads.",
    hint: "Try searching for 'oil' or 'lubricant'."
  },
  {
    id: "credits",
    title: "Credits & Top-up",
    body: "Your account uses credits. $100 top-up gives 100 credits. If you run out, use Top-up to continue searching.",
    hint: "Go to Subscription / Top-up to add credits."
  },
  {
    id: "export",
    title: "Export Leads",
    body: "You can export search results as Excel (CSV coming soon). Click Export to download leads.",
    hint: "Exported files appear in the Exports panel."
  },
  {
    id: "push",
    title: "Push to AI Voice Bot",
    body: "After subscribing to the AI voice bot, you can push contact lists and let the bot call leads automatically.",
    hint: "Find 'Push to AI Voice Bot' at the bottom of search results."
  },
  {
    id: "crm",
    title: "CRM Integration Request",
    body: "If you want CRM integration, fill the CRM request form. Admin will contact you to complete the integration.",
    hint: "Use the CRM Integration page to submit your request."
  },
  {
    id: "support",
    title: "Need Help?",
    body: "Access demo videos, documentation or contact support from the dashboard.",
    hint: "Use the Help button anytime to replay this tour."
  }
];

type Props = {
  open: boolean;
  onClose: () => void;
  steps?: TourStep[];
};

export default function OnboardingTour({ open, onClose, steps = DEFAULT_STEPS }: Props) {
  const [index, setIndex] = useState(0);

  if (!open) return null;

  const step = steps[index];

  function next() {
    if (index < steps.length - 1) setIndex(index + 1);
    else onClose();
  }
  function prev() {
    if (index > 0) setIndex(index - 1);
  }

  return (
    <div style={backdropStyle}>
      <div style={cardStyle}>
        <h2 style={{ margin: 0 }}>{step.title}</h2>
        <p style={{ marginTop: 10 }}>{step.body}</p>
        {step.hint && <div style={hintStyle}>Tip: {step.hint}</div>}

        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20 }}>
          <div>
            <button onClick={prev} disabled={index === 0} style={buttonStyleSecondary}>
              ← Prev
            </button>
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            <button
              onClick={() => {
                // Skip to end
                onClose();
              }}
              style={buttonStyleSecondary}
            >
              Skip
            </button>

            <button onClick={next} style={buttonStylePrimary}>
              {index < steps.length - 1 ? "Next" : "Finish"}
            </button>
          </div>
        </div>

        <div style={{ marginTop: 12, fontSize: 12, color: "#666" }}>
          Step {index + 1} of {steps.length}
        </div>
      </div>
    </div>
  );
}

// Inline styles (small, self-contained)
const backdropStyle: React.CSSProperties = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.45)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 9999
};

const cardStyle: React.CSSProperties = {
  width: 680,
  maxWidth: "calc(100% - 40px)",
  background: "white",
  padding: 20,
  borderRadius: 8,
  boxShadow: "0 8px 30px rgba(0,0,0,0.25)"
};

const buttonStylePrimary: React.CSSProperties = {
  background: "#0b67ff",
  color: "white",
  border: "none",
  padding: "8px 14px",
  borderRadius: 6,
  cursor: "pointer"
};
const buttonStyleSecondary: React.CSSProperties = {
  background: "#eef2ff",
  color: "#111",
  border: "none",
  padding: "8px 12px",
  borderRadius: 6,
  cursor: "pointer"
};
const hintStyle: React.CSSProperties = {
  marginTop: 8,
  padding: "8px 10px",
  background: "#f5f7ff",
  borderRadius: 6,
  color: "#333"
};

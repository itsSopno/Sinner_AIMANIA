// Redesigned with unslop by Damir Sokolovsky (@heydamir), CC BY 4.0
import React, { useState } from "react";

// Update this date when you publish the revised text.
const lastRevision = "Jan 02, 2026";

const documents = {
  privacy: {
    label: "Privacy policy",
    clauses: [
      {
        title: "Data collection",
        text: "At AIMANIA, we collect neural pattern metadata and user configuration logs. This ensures your digital intellectual property remains within your exclusive control.",
      },
      {
        title: "Security protocols",
        text: "All vault assets are protected by AES-256 encryption.",
      },
    ],
  },
  terms: {
    label: "Terms of service",
    clauses: [
      {
        title: "Usage rights",
        text: "Publishing a model grants a non-exclusive license. Buyers receive perpetual commercial rights unless specified otherwise by the creator. AIMANIA keeps 20% of each sale, and the seller receives the remaining 80%.",
      },
      {
        title: "Liability",
        text: "AIMANIA provides neural assets “as is”. We are not liable for model hallucinations or logic inaccuracies.",
      },
    ],
  },
};

const tabs = Object.keys(documents);

const details = [
  ["Last revision", lastRevision],
  ["Authority", "Global Ops"],
  ["Status", "Active"],
];

const PrivacyTerms = () => {
  const [activeTab, setActiveTab] = useState("privacy");

  const handleKeyDown = (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next = tabs[(tabs.indexOf(activeTab) + 1) % tabs.length];
    setActiveTab(next);
    document.getElementById(`tab-${next}`)?.focus();
  };

  return (
    <section className="min-h-screen w-full bg-[#f4f4e8] px-6 pb-24 pt-32 font-sans text-[#171714] md:px-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-4xl font-medium leading-[1.15] tracking-tight md:text-6xl">
          Privacy and <span className="bg-[#c3fb12] px-1">terms</span>
        </h1>

        <div role="tablist" aria-label="Legal documents" className="mt-12 flex gap-8 border-b border-[#171714]">
          {tabs.map((tab) => (
            <button
              key={tab}
              id={`tab-${tab}`}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              aria-controls="legal-panel"
              tabIndex={activeTab === tab ? 0 : -1}
              onClick={() => setActiveTab(tab)}
              onKeyDown={handleKeyDown}
              className={`border-b-4 py-4 font-medium transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#171714] ${activeTab === tab
                  ? "border-[#c3fb12] text-[#171714]"
                  : "border-transparent text-[#66655d] hover:text-[#171714]"
                }`}
            >
              {documents[tab].label}
            </button>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_3fr] lg:gap-16">
          <aside className="order-2 lg:order-1">
            <div className="lg:sticky lg:top-32">
              <dl className="text-sm">
                {details.map(([term, value]) => (
                  <div key={term} className="flex justify-between gap-4 border-b border-[#171714]/10 py-3">
                    <dt className="text-[#66655d]">{term}</dt>
                    <dd className="text-right tabular-nums">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-sm leading-relaxed text-[#55544d]">
                These policies protect everyone in the AIMANIA network
              </p>
            </div>
          </aside>

          <div
            id="legal-panel"
            role="tabpanel"
            aria-labelledby={`tab-${activeTab}`}
            className="order-1 max-w-2xl lg:order-2"
          >
            {documents[activeTab].clauses.map((clause) => (
              <article key={clause.title} className="border-b border-[#171714]/10 pb-8 pt-8 first:pt-0">
                <h2 className="flex items-center gap-3 text-2xl font-medium">
                  <span aria-hidden="true" className="h-3 w-3 shrink-0 border border-[#171714] bg-[#c3fb12]" />
                  {clause.title}
                </h2>
                <p className="mt-4 text-lg leading-relaxed">{clause.text}</p>
              </article>
            ))}
          </div>
        </div>

        <p className="mt-16 font-mono text-xs text-[#66655d]">Ref ID: AV-LEGAL-2026</p>
      </div>
    </section>
  );
};

export default PrivacyTerms;
import { useContext, useState, useEffect, useRef } from "react";
import { AuthContext } from "../../Authcontext";
import { Link } from "react-router";
import gsap from "gsap";
import AISpinner from "../AIspinner/AISpinner";

const focusInset =
  "outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#d0ff00]";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const Model = () => {
  const { modelData } = useContext(AuthContext);
  const [searchTerm, setSearchTerm] = useState("");
  const [framework, setFramework] = useState("All");
  const cardsRef = useRef([]);

  const loading = !modelData || modelData.length === 0;
  const frameworks = ["All", ...new Set((modelData || []).map((item) => item.framework))];

  const filteredModels = (modelData || [])
    .filter((item) => item.createdAt)
    .filter(
      (item) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.useCase.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter((item) => (framework === "All" ? true : item.framework === framework));

  const clearFilters = () => {
    setSearchTerm("");
    setFramework("All");
  };

  // Runs when the list first loads and when the framework changes,
  // not on every keystroke or every render.
  useEffect(() => {
    if (loading || prefersReducedMotion()) return;
    const cards = cardsRef.current.filter(Boolean);
    if (!cards.length) return;

    const tween = gsap.fromTo(
      cards,
      { opacity: 0, y: 8 },
      {
        opacity: 1,
        y: 0,
        duration: 0.4,
        ease: "expo.out",
        stagger: Math.min(0.03, 0.4 / cards.length),
        clearProps: "opacity,transform",
      }
    );
    return () => tween.kill();
  }, [framework, loading]);

  return (
    <section className="w-full min-h-screen bg-[#141415] text-[#ededed] pt-24 border-t border-white/[0.08]">
      {/* Header and controls */}
      <div className="w-full border-b border-white/[0.08]">
        <div className="mx-auto w-full max-w-[1600px] px-6 md:px-12 py-16 flex flex-col lg:flex-row lg:items-end justify-between gap-12">
          <h1 className="humane-font text-5xl md:text-8xl font-normal leading-[0.9] md:tracking-[-0.03em]">
            Models
          </h1>

          <div className="flex flex-col sm:flex-row w-full lg:w-auto overflow-hidden rounded-lg border border-white/[0.08] bg-[#19191b]">
            <input
              type="text"
              aria-label="Search models"
              placeholder="Search models"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`flex-grow w-full lg:w-80 bg-transparent px-5 h-12 text-sm placeholder:text-[#85858b] border-b sm:border-b-0 sm:border-r border-white/[0.08] transition-colors duration-150 focus:bg-white/[0.04] ${focusInset}`}
            />
            <select
              aria-label="Framework"
              value={framework}
              onChange={(e) => setFramework(e.target.value)}
              className={`bg-transparent px-5 h-12 text-sm text-[#ededed] cursor-pointer transition-colors duration-150 hover:bg-white/[0.04] ${focusInset}`}
            >
              {frameworks.map((fw) => (
                <option key={fw} value={fw} className="bg-[#19191b] text-[#ededed]">
                  {fw === "All" ? "All frameworks" : fw}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="mx-auto w-full max-w-[1600px] px-6 md:px-12 py-12">
        {loading ? (
          <div className="flex items-center justify-center py-40">
            <AISpinner />
          </div>
        ) : filteredModels.length === 0 ? (
          <div className="flex flex-col items-center gap-4 py-32 text-center">
            <p className="text-sm text-[#a1a1a6]">No models match your search</p>
            <button
              type="button"
              onClick={clearFilters}
              className="h-9 px-4 rounded-lg bg-white/[0.06] border border-white/[0.08] text-sm text-[#ededed] transition-colors duration-150 hover:bg-white/10 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d0ff00]"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-px bg-white/[0.08] border border-white/[0.08] rounded-xl overflow-hidden">
            {filteredModels.map((expert, index) => (
              <Link
                to={`/MODEL/${expert._id}`}
                key={expert._id}
                ref={(el) => (cardsRef.current[index] = el)}
                className={`group relative flex flex-col bg-[#141415] p-6 overflow-hidden transition-colors duration-150 hover:bg-[#19191b] ${focusInset}`}
              >
                <div className="aspect-square w-full mb-6 overflow-hidden rounded-lg bg-white/[0.04]">
                  <img
                    src={expert.image || "/default-model.png"}
                    alt={expert.name}
                    className="w-full h-full object-contain p-6"
                  />
                </div>

                <div className="mt-auto space-y-3">
                  <h3 className="text-lg leading-6 font-medium text-[#ededed]">
                    {expert.name}
                  </h3>

                  <div className="pt-3 border-t border-white/[0.08] space-y-2">
                    <div className="flex justify-between items-center text-[13px] leading-5">
                      <span className="text-[#85858b]">Framework</span>
                      <span className="font-mono text-[#ededed]">{expert.framework}</span>
                    </div>
                    <p className="text-[13px] leading-5 text-[#a1a1a6] line-clamp-2">
                      {expert.useCase}
                    </p>
                  </div>
                </div>

                {/* Signature: lime bar on hover and keyboard focus */}
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[#d0ff00] scale-x-0 origin-left transition-transform duration-200 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Model;
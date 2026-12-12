// Redesigned with unslop by Damir Sokolovsky (@heydamir), CC BY 4.0
import React, { useContext } from "react";
import { AuthContext } from "../../Authcontext";
import { Link } from "react-router";
import { motion, useReducedMotion } from "framer-motion";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171714]";

const heading = "text-3xl font-medium leading-[1.15] tracking-tight md:text-5xl";

const HomeSections = () => {
  const { modelData } = useContext(AuthContext);
  const reduceMotion = useReducedMotion();

  const recentModels = modelData?.length
    ? [...modelData]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 8)
    : [];

  const reveal = {
    initial: { opacity: 0, y: reduceMotion ? 0 : 8 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.4, ease: [0.2, 0, 0, 1] },
  };

  return (
    <div className="w-full bg-[#f4f4e8] px-6 font-sans text-[#171714] md:px-8">
      {/* 1. Newest models */}
      <section className="mx-auto max-w-6xl py-16 md:py-24">
        <motion.div {...reveal}>
          <h2 className={heading}>Newest AI models</h2>
          <p className="mt-4 text-lg text-[#55544d]">The latest additions to AIMANIA</p>

          {recentModels.length === 0 ? (
            <p className="mt-8 border-t border-[#171714] py-8 text-[#55544d]">No models to show yet</p>
          ) : (
            <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {recentModels.map((model) => (
                <li key={model._id}>
                  <Link
                    to={`/MODEL/${model._id}`}
                    className={`flex h-full items-center gap-4 rounded-xl border border-[#171714]/10 bg-white p-4 transition-colors duration-150 hover:border-[#171714] ${focusRing}`}
                  >
                    <img
                      src={model.image || "/default.png"}
                      alt=""
                      className="h-16 w-16 shrink-0 rounded object-cover"
                    />
                    <span className="min-w-0">
                      <span className="block break-words font-medium">{model.name}</span>
                      <span className="mt-1 block text-sm text-[#66655d]">
                        {model.framework || "Framework not listed"}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </motion.div>
      </section>

      {/* 2. What AIMANIA is */}
      <section className="mx-auto max-w-6xl border-t border-[#171714] py-16 md:py-24">
        <motion.div {...reveal} className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <div>
            <h2 className={heading}>
              More than a <span className="whitespace-nowrap bg-[#c3fb12] px-1">model directory</span>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#55544d]">
              AIMANIA connects complex AI research with real-world use at scale
            </p>
          </div>

          <dl className="flex flex-col-reverse lg:items-end">
            <dt className="mt-2 text-[#55544d]">Uptime</dt>
            <dd className="text-6xl font-medium tabular-nums tracking-tight md:text-8xl">99.9%</dd>
          </dl>
        </motion.div>
      </section>

      {/* 3. Call to action */}
      <section className="mx-auto max-w-6xl border-t border-[#171714] py-16 md:py-24">
        <motion.div {...reveal} className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <h2 className={heading}>Find your next AI model</h2>
          <Link
            to="/MODEL"
            className={`inline-flex h-12 shrink-0 items-center rounded-lg bg-[#171714] px-6 text-sm font-medium text-[#f4f4e8] transition-colors duration-150 hover:bg-[#33332e] ${focusRing}`}
          >
            Browse models
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default HomeSections;
// Redesigned with unslop by Damir Sokolovsky (@heydamir), CC BY 4.0
import React from 'react';
import { Link } from 'react-router';
import { motion, useReducedMotion } from 'framer-motion';

const steps = [
  { name: 'Classification', note: 'Sorts data into categories' },
  { name: 'Generative', note: 'Creates new text, images and code' },
  { name: 'Agentic', note: 'Plans and carries out tasks with several steps', current: true },
];

const AgenticSection = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-[#f4f4e8] px-6 py-16 font-sans text-[#171714] md:px-8 md:py-24">
      <motion.div
        className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16"
        initial={{ opacity: 0, y: reduceMotion ? 0 : 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
      >
        <div>
          <h2 className="text-4xl font-medium leading-[1.15] tracking-tight md:text-6xl">
            The <span className="whitespace-nowrap bg-[#c3fb12] px-1">agentic era</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed">
            AI is shifting from classification to generative and agentic systems
          </p>
          <p className="mt-4 max-w-lg leading-relaxed text-[#55544d]">
            We treat responsibility as the core measure of performance
          </p>
          <Link
            to="/MODEL"
            className="mt-8 inline-flex h-12 items-center rounded-lg bg-[#171714] px-6 text-sm font-medium text-[#f4f4e8] transition-colors duration-150 hover:bg-[#33332e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171714]"
          >
            Explore autonomy
          </Link>
        </div>

        <ol className="rounded-xl border border-[#171714]/10 bg-white px-6">
          {steps.map((step) => (
            <li
              key={step.name}
              aria-current={step.current ? 'step' : undefined}
              className="flex gap-4 border-b border-[#171714]/10 py-6 last:border-b-0"
            >
              <span
                aria-hidden="true"
                className={`mt-2 h-3 w-3 shrink-0 border border-[#171714] ${step.current ? 'bg-[#c3fb12]' : ''}`}
              />
              <div>
                <h3 className="text-xl font-medium">{step.name}</h3>
                <p className="mt-1 text-[#55544d]">{step.note}</p>
              </div>
            </li>
          ))}
        </ol>
      </motion.div>
    </section>
  );
};

export default AgenticSection;
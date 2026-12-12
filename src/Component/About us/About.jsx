// Redesigned with unslop by Damir Sokolovsky (@heydamir), CC BY 4.0
import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import supportFlow from './support-flow.svg';

// Sample content. Keep the "Example" label until a real customer
// has agreed to these details and the figures can be backed up.
const metrics = [
  ['62%', 'Lower support costs'],
  ['3x', 'Faster ticket resolution'],
  ['87%', 'Less time spent on support'],
];

const details = [
  ['Industry', 'Enterprise software'],
  ['Company size', '450 employees'],
  ['Automation timeline', '2 months'],
];

const KymaCaseStudy = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-[#f4f4e8] px-6 py-16 font-sans text-[#171714] md:px-8 md:py-24">
      <motion.div
        className="mx-auto max-w-6xl"
        initial={{ opacity: 0, y: reduceMotion ? 0 : 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
      >
        <p className="border-b border-[#171714] pb-4 text-sm">
          Example case study with a fictional company and sample figures
        </p>

        <div className="mt-12 grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-4xl font-medium leading-[1.15] tracking-tight md:text-5xl">
              How Example Co. could cut support costs by{' '}
              <span className="whitespace-nowrap bg-[#c3fb12] px-1">62%</span>
            </h2>

            <dl className="mt-8 border-t border-[#171714]">
              {details.map(([term, value]) => (
                <div key={term} className="flex justify-between gap-4 border-b border-[#171714]/10 py-4">
                  <dt className="text-[#55544d]">{term}</dt>
                  <dd className="text-right">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <figure className="rounded-xl border border-[#171714]/10 bg-white p-6">
            <img
              src={supportFlow}
              alt="New support tickets go to automation, which resolves most and passes the rest to a person"
              className="mx-auto h-auto w-full max-w-md"
              width="480"
              height="560"
            />
          </figure>
        </div>

        <dl className="mt-16 grid grid-cols-1 gap-8 border-t border-[#171714] pt-8 sm:grid-cols-3">
          {metrics.map(([figure, label]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="mt-2 text-[#55544d]">{label}</dt>
              <dd className="text-6xl font-medium tabular-nums tracking-tight md:text-7xl">{figure}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  );
};

export default KymaCaseStudy;
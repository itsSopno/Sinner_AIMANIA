// Redesigned with unslop by Damir Sokolovsky (@heydamir), CC BY 4.0
import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// Example data for illustration. Replace with tasks Kyma really automates.
const jobs = [
  { time: '02:00', task: 'Sorted new support emails', result: '128 emails' },
  { time: '02:14', task: 'Matched invoices to payments', result: '46 invoices' },
  { time: '02:31', task: 'Updated customer records', result: '212 records' },
  { time: '03:05', task: 'Drafted follow-up replies', result: '37 drafts' },
  { time: '06:00', task: 'Sent the daily summary', result: '1 report' },
];

const KymaHeroLight = ({ onSeeHow }) => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="min-h-screen bg-[#f6f5ef] px-6 py-16 font-sans text-[#171714] md:px-8 md:py-24">
      <motion.div
        className="mx-auto max-w-6xl"
        initial={{ opacity: 0, y: reduceMotion ? 0 : 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
      >
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <h1 className="text-4xl font-medium leading-[1.15] tracking-tight md:text-6xl">
            Custom AI systems that handle your{' '}
            <span className="whitespace-nowrap bg-[#c1ff00] px-1">repetitive work</span>
          </h1>

          <div>
            <p className="max-w-md text-lg leading-relaxed text-[#55544d]">
              Spend your time on growth while the routine tasks run automatically
            </p>
            <button
              type="button"
              onClick={onSeeHow}
              className="mt-6 h-12 rounded-lg bg-[#171714] px-6 text-sm font-medium text-[#f6f5ef] transition-[background-color,transform] duration-150 hover:bg-[#33332e] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171714]"
            >
              See how it works
            </button>
            <p className="mt-6 text-sm text-[#66655d]">
              Trusted by <span className="tabular-nums text-[#171714]">50+</span> companies
            </p>
          </div>
        </div>

        <figure className="mt-16 rounded-xl border border-[#171714]/10 bg-white shadow-sm">
          <div className="flex items-center justify-between gap-4 border-b border-[#171714] px-6 py-4">
            <span className="font-medium">Overnight run</span>
            <span className="text-xs text-[#66655d]">Example data</span>
          </div>

          <ul className="px-6">
            {jobs.map((job) => (
              <li
                key={job.time}
                className="grid grid-cols-[48px_1fr_12px] items-center gap-x-4 border-b border-[#171714]/10 py-4 last:border-b-0 sm:grid-cols-[64px_1fr_auto_12px]"
              >
                <span className="font-mono text-xs tabular-nums text-[#66655d]">{job.time}</span>
                <span className="text-sm md:text-base">{job.task}</span>
                <span className="col-start-2 row-start-2 font-mono text-xs tabular-nums text-[#66655d] sm:col-start-3 sm:row-start-1 sm:text-right">
                  {job.result}
                </span>
                <span
                  role="img"
                  aria-label="Done"
                  className="col-start-3 row-start-1 h-3 w-3 border border-[#171714]/20 bg-[#c1ff00] sm:col-start-4"
                />
              </li>
            ))}
          </ul>

          <figcaption className="border-t border-[#171714] px-6 py-4 text-sm">
            Work that used to take <span className="font-medium tabular-nums">6 hours</span> now runs automatically
          </figcaption>
        </figure>
      </motion.div>
    </section>
  );
};

export default KymaHeroLight;
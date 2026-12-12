// Redesigned with unslop by Damir Sokolovsky (@heydamir), CC BY 4.0
import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const milestones = [
  { year: '1958', name: 'Perceptron', note: "Frank Rosenblatt's early neural network that learned from examples" },
  { year: '1966', name: 'ELIZA', note: "Joseph Weizenbaum's program that held typed conversations by matching patterns" },
  { year: '2012', name: 'AlexNet', note: "A deep neural network that won the ImageNet image recognition contest by a wide margin" },
  { year: '2017', name: 'Transformer', note: "The design behind most of today’s large language models" },
  { year: '2022', name: 'ChatGPT', note: "OpenAI’s chat assistant, which brought language models to a wide public" },
];

const HistorySection = () => {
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
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-2 lg:gap-16">
          <h2 className="text-4xl font-medium leading-[1.15] tracking-tight md:text-6xl">
            History of{' '}
            <span className="whitespace-nowrap bg-[#c3fb12] px-1">AI models</span>
          </h2>

          <div>
            <p className="max-w-lg text-lg leading-relaxed">
              Artificial intelligence (AI) is the creation of machines that can think, learn, and make decisions like humans
            </p>
            <p className="mt-4 max-w-lg leading-relaxed text-[#55544d]">
              Early AI focused on problem-solving and logical reasoning, now evolving toward advanced human-like intelligence
            </p>
            <a
              href="#ai-timeline"
              className="mt-6 inline-flex h-12 items-center rounded-lg bg-[#171714] px-6 text-sm font-medium text-[#f4f4e8] transition-colors duration-150 hover:bg-[#33332e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171714]"
            >
              Explore timeline
            </a>
          </div>
        </div>

        <ol
          id="ai-timeline"
          className="mt-16 grid scroll-mt-24 grid-cols-1 border-t border-[#171714] lg:grid-cols-5 lg:gap-6"
        >
          {milestones.map((item) => (
            <li
              key={item.year}
              className="relative border-b border-[#171714]/10 py-6 lg:border-b-0"
            >
              <span
                aria-hidden="true"
                className="absolute -top-1.5 left-0 hidden h-3 w-3 border border-[#171714] bg-[#c3fb12] lg:block"
              />
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-3 w-3 border border-[#171714] bg-[#c3fb12] lg:hidden" />
                <span className="font-mono text-sm tabular-nums text-[#55544d]">{item.year}</span>
              </div>
              <h3 className="mt-3 text-xl font-medium">{item.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#55544d]">{item.note}</p>
            </li>
          ))}
        </ol>
      </motion.div>
    </section>
  );
};

export default HistorySection;
import { useEffect, useRef, useContext } from 'react';
import { useParams, Link } from 'react-router';
import gsap from 'gsap';
import { AuthContext } from '../../Authcontext';
import './model.css';

const focusRing =
  'outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d0ff00]';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const formatDate = (value) => {
  const d = new Date(value);
  return Number.isNaN(d.getTime())
    ? value
    : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
};

const ModelDetail = () => {
  const { id } = useParams();
  const { modelData } = useContext(AuthContext);
  const model = modelData?.find((m) => m._id === id);

  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const titleRef = useRef(null);
  const textRef = useRef(null);
  const descRef = useRef(null);
  const listRef = useRef(null);
  const buttonsRef = useRef(null);

  // One short fade and rise on load. No scroll-linked animation.
  useEffect(() => {
    if (!model || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const items = [
        imageRef.current,
        titleRef.current,
        textRef.current,
        descRef.current,
        listRef.current,
        buttonsRef.current,
      ].filter(Boolean);

      gsap.from(items, {
        opacity: 0,
        y: 8,
        duration: 0.4,
        ease: 'expo.out',
        stagger: 0.04,
        clearProps: 'opacity,transform',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [model]);

  const secondaryBtn = `inline-flex items-center h-11 px-5 rounded-lg bg-white/[0.06] border border-white/[0.08] text-sm text-[#ededed] transition-colors duration-150 hover:bg-white/10 ${focusRing}`;

  if (!model) {
    return (
      <section className="min-h-screen bg-[#141415] text-[#ededed] pt-24 pb-20 flex flex-col items-center justify-center gap-4 text-center">
        <h1 className="text-lg font-medium">Model not found</h1>
        <Link to="/MODEL" className={secondaryBtn}>
          Back to models
        </Link>
      </section>
    );
  }

  const specs = [
    ['Framework', model.framework],
    ['Created by', model.createdBy],
    ['Dataset', model.dataset],
    ['Date', formatDate(model.createdAt)],
    ['Price', model.purchased],
  ];

  return (
    <section
      ref={sectionRef}
      className="min-h-screen bg-[#141415] text-[#ededed] pt-24 pb-20 px-6 flex items-center justify-center"
    >
      <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 bg-[#19191b] border border-white/[0.08] rounded-2xl p-6">
        <div
          ref={imageRef}
          className="aspect-square w-full flex items-center justify-center rounded-lg bg-white/[0.04]"
        >
          <img
            src={model.image}
            alt={model.name}
            className="object-contain w-full h-full p-6"
          />
        </div>

        <div className="flex flex-col justify-center py-2">
          <h1
            ref={titleRef}
            className="text-4xl md:text-5xl leading-[1.1] font-medium md:tracking-[-0.02em] mb-4"
          >
            {model.name}
          </h1>

          <p ref={textRef} className="text-lg leading-7 text-[#a1a1a6] mb-4">
            {model.useCase}
          </p>

          {model.description && (
            <p ref={descRef} className="text-[15px] leading-6 text-[#a1a1a6] mb-8">
              {model.description}
            </p>
          )}

          <dl
            ref={listRef}
            className="grid grid-cols-[112px_1fr] border-t border-white/[0.08] text-sm"
          >
            {specs.map(([label, value]) => (
              <div key={label} className="contents">
                <dt className="py-2 text-[#85858b] border-b border-white/[0.08]">{label}</dt>
                <dd className="py-2 text-[#ededed] tabular-nums border-b border-white/[0.08]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          <div ref={buttonsRef} className="mt-8 flex gap-3">
            <button
              type="button"
              className={`h-11 px-5 rounded-lg bg-[#ededed] text-[#141415] text-sm font-medium transition-[color,background-color,transform] duration-150 hover:bg-white active:scale-[0.98] ${focusRing}`}
            >
              Purchase
            </button>
            <Link to="/MODEL" className={secondaryBtn}>
              Back to models
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ModelDetail;
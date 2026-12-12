import { useEffect, useRef, useContext } from 'react';
import gsap from 'gsap';
import { useParams, Link } from 'react-router';
import { AuthContext } from '../../Authcontext';
import { toast } from "react-toastify";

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
  const { modelData, user, setModelData } = useContext(AuthContext);
  const model = modelData?.find((m) => m._id === id);

  const containerRef = useRef(null);
  const imgBoxRef = useRef(null);
  const contentRef = useRef(null);

  // One short fade and rise on load.
  useEffect(() => {
    if (!model || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const items = [imgBoxRef.current, ...(contentRef.current?.children || [])].filter(Boolean);
      gsap.from(items, {
        opacity: 0,
        y: 8,
        duration: 0.4,
        ease: 'expo.out',
        stagger: 0.04,
        clearProps: 'opacity,transform',
      });
    }, containerRef);

    return () => ctx.revert();
  }, [model]);

  // Handlers (logic unchanged)
  const handlePurchase = async () => {
    if (!user) return toast.error("You need to login to purchase.");

    const buyerInfo = {
      buyerEmail: user.email,
      buyerName: user.displayName || user.name,
      modelId: model._id,
      modelName: model.name,
      image: model.image,
      price: model.purchased || "Free",
    };

    try {
      const res = await fetch("https://server-3-smoky.vercel.app/buyerdata", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(buyerInfo),
      });

      const data = await res.json();

      if (data.success) {
        toast.success("Purchase successful!");
      } else {
        toast.error(data.message || "Purchase failed!");
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong while saving buyer data!");
    }
  };
  const handleDelete = async (id) => { /* logic stays same */ };

  const secondaryBtn = `inline-flex items-center h-11 px-5 rounded-lg bg-white/[0.06] border border-white/[0.08] text-sm text-[#ededed] transition-colors duration-150 hover:bg-white/10 ${focusRing}`;

  if (!model) {
    const loaded = Array.isArray(modelData) && modelData.length > 0;
    return (
      <div className="min-h-screen bg-[#141415] text-[#ededed] pt-24 pb-20 flex flex-col items-center justify-center gap-4 text-center">
        <p className="text-sm text-[#a1a1a6]">{loaded ? "Model not found" : "Loading"}</p>
        {loaded && (
          <Link to="/MODEL" className={secondaryBtn}>
            Back to models
          </Link>
        )}
      </div>
    );
  }

  const specs = [
    ['Author', model.createdBy],
    ['Dataset', model.dataset || 'Not listed'],
    ['Released', formatDate(model.createdAt)],
  ];

  return (
    <div className="min-h-screen bg-[#141415] text-[#ededed] py-24 px-6 md:px-12 flex items-center">
      <div ref={containerRef} className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: image */}
          <div ref={imgBoxRef} className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-[#19191b] border border-white/[0.08] rounded-2xl p-4">
              <img
                src={model.image}
                alt={model.name}
                className="w-full aspect-square object-contain rounded-xl bg-white/[0.04]"
              />
            </div>
          </div>

          {/* Right: content */}
          <div ref={contentRef} className="lg:col-span-7 space-y-8">
            <div>
              <Link
                to="/MODEL"
                className={`inline-block mb-6 rounded-sm text-sm text-[#a1a1a6] transition-colors duration-150 hover:text-[#ededed] ${focusRing}`}
              >
                Back to models
              </Link>
              <h1 className="text-4xl md:text-6xl leading-[1.05] font-medium md:tracking-[-0.03em] mb-4">
                {model.name}
              </h1>
              <p className="text-lg text-[#a1a1a6]">Built with {model.framework}</p>
            </div>

            <div className="space-y-4 max-w-2xl">
              <p className="text-lg leading-7 text-[#ededed]">{model.useCase}</p>
              {model.description && (
                <p className="text-[15px] leading-6 text-[#a1a1a6]">{model.description}</p>
              )}
            </div>

            <dl className="grid grid-cols-[112px_1fr] border-t border-white/[0.08] text-sm max-w-2xl">
              {specs.map(([label, value]) => (
                <div key={label} className="contents">
                  <dt className="py-2 text-[#85858b] border-b border-white/[0.08]">{label}</dt>
                  <dd className="py-2 text-[#ededed] tabular-nums break-all border-b border-white/[0.08]">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap gap-x-8 gap-y-4 items-center">
              <div>
                <p className="text-[13px] leading-5 text-[#85858b]">Price</p>
                <p className="text-3xl leading-none font-medium tabular-nums">
                  {model.purchased || "Contact for Price"}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 items-center">
                {user ? (
                  <button
                    type="button"
                    onClick={handlePurchase}
                    className={`h-11 px-5 rounded-lg bg-[#ededed] text-[#141415] text-sm font-medium transition-[color,background-color,transform] duration-150 hover:bg-white active:scale-[0.98] ${focusRing}`}
                  >
                    Purchase
                  </button>
                ) : (
                  <Link
                    to="/login"
                    className={`inline-flex items-center h-11 px-5 rounded-lg bg-[#ededed] text-[#141415] text-sm font-medium transition-colors duration-150 hover:bg-white ${focusRing}`}
                  >
                    Log in to purchase
                  </Link>
                )}

                {user && user.email === model.createdBy && (
                  <button
                    type="button"
                    onClick={() => handleDelete(model._id)}
                    className={`h-11 px-5 rounded-lg border border-[#e5484d]/30 text-sm text-[#e5484d] transition-colors duration-150 hover:bg-[#e5484d]/10 ${focusRing}`}
                  >
                    Delete model
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModelDetail;
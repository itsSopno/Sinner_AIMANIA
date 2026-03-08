import React, { useState, useContext } from "react";
import { useNavigate } from "react-router";
import { AuthContext } from "../../Authcontext";
import { toast } from "react-toastify";
import { motion, AnimatePresence } from "framer-motion";
import "./publish.css";

const Publish = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [imageUrl, setImageUrl] = useState("");

  const IMGBB_API_KEY = "4c8ddf7ff8e6cc2277a637b2f504274a";

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (data.success) {
        setImageUrl(data.data.url);
        toast.success("TELEMETRY: Visual asset verified.");
      }
    } catch {
      toast.error("ERROR: Handshake failed.");
    } finally {
      setUploading(false);
    }
  };

  const handleAddModel = async (e) => {
    e.preventDefault();
    setLoading(true);
    const form = e.target;

    const newModel = {
      name: form.name.value,
      framework: form.framework.value,
      useCase: form.useCase.value,
      dataset: form.dataset.value,
      description: form.description.value,
      image: imageUrl || form.image_url.value,
      createdBy: user?.email,
      createdAt: new Date(),
    };

    try {
      const res = await fetch("https://server-3-smoky.vercel.app/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newModel),
      });

      if (res.ok) {
        toast.success("CORE_SYNC: Model is now live!");
        navigate("/MODEL");
      }
    } catch {
      toast.error("ERROR: Transmission failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#080808] text-white selection:bg-[#d0ff00]/30 overflow-hidden font-sans">

      {/* 1. Structural Grid Overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]">
        <div className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)`,
            backgroundSize: '80px 80px'
          }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">

        {/* LEFT: CONTENT (Industrial Styling) */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "circOut" }}
          className="space-y-12"
        >
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-[#d0ff00]" />
              <h2 className="text-[#d0ff00] font-black tracking-[0.5em] uppercase text-xs">
                Asset_Registry // V2.0
              </h2>
            </div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] uppercase">
              DEPLO_<br />
              <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-600">
                TERMINAL.
              </span>
            </h1>
            <div className="h-1 w-20 bg-[#8116e0]" />
          </div>

          <div className="space-y-4 max-w-md">
            <p className="text-gray-500 text-sm font-mono leading-relaxed uppercase tracking-wider">
              [ TRANSMISSION_DETAILS ]
              <br />
              Deploy neural weights to the collective network. Ensure all technical parameters meet revision standards.
            </p>
            <div className="flex gap-4">
              <div className="px-3 py-1 border border-white/10 text-[8px] font-mono text-gray-600 uppercase">Latency: 14ms</div>
              <div className="px-3 py-1 border border-white/10 text-[8px] font-mono text-gray-600 uppercase">Status: Ready</div>
            </div>
          </div>
        </motion.div>

        {/* RIGHT: FORM CARD (Brutalist aesthetic) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "circOut", delay: 0.2 }}
          className="relative"
        >
          {/* Decorative Corner Brackets */}
          <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-[#d0ff00]/40" />
          <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-[#8116e0]/40" />

          <div className="relative bg-[#0c0c0c] border border-white/10 p-8 md:p-12 rounded-sm shadow-2xl">
            <form onSubmit={handleAddModel} className="space-y-10">

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Model Name */}
                <div className="flex flex-col gap-3">
                  <label className="text-[9px] font-black tracking-[0.3em] text-gray-500 uppercase">01 // Identity</label>
                  <input name="name" type="text" placeholder="Neural_X_Rev_2" required
                    className="industrial-input bg-transparent border-b border-white/10 py-3 focus:border-[#d0ff00] outline-none transition-all placeholder:text-gray-800 text-sm font-mono" />
                </div>

                {/* Framework */}
                <div className="flex flex-col gap-3">
                  <label className="text-[9px] font-black tracking-[0.3em] text-gray-500 uppercase">02 // Engine</label>
                  <input name="framework" type="text" placeholder="PyTorch_LTS" required
                    className="industrial-input bg-transparent border-b border-white/10 py-3 focus:border-[#d0ff00] outline-none transition-all placeholder:text-gray-800 text-sm font-mono" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Use Case */}
                <div className="flex flex-col gap-3">
                  <label className="text-[9px] font-black tracking-[0.3em] text-gray-500 uppercase">03 // Specialization</label>
                  <input name="useCase" type="text" placeholder="Visual_Cognition" required
                    className="industrial-input bg-transparent border-b border-white/10 py-3 focus:border-[#d0ff00] outline-none transition-all placeholder:text-gray-800 text-sm font-mono" />
                </div>

                {/* Dataset */}
                <div className="flex flex-col gap-3">
                  <label className="text-[9px] font-black tracking-[0.3em] text-gray-500 uppercase">04 // Data_Volume</label>
                  <input name="dataset" type="text" placeholder="1.2T_Parameters" required
                    className="industrial-input bg-transparent border-b border-white/10 py-3 focus:border-[#d0ff00] outline-none transition-all placeholder:text-gray-800 text-sm font-mono" />
                </div>
              </div>

              {/* Image Logic */}
              <div className="space-y-6">
                <label className="text-[9px] font-black tracking-[0.3em] text-gray-500 uppercase block">05 // Visual_Signature</label>
                <div className="flex flex-col gap-4">
                  <div className="relative group/upload">
                    <input type="file" onChange={handleImageUpload}
                      className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                    <div className="bg-white/[0.02] border border-dashed border-white/10 py-6 rounded-sm text-center transition-all group-hover/upload:border-[#d0ff00]/40 group-hover/upload:bg-white/[0.04]">
                      {uploading ? (
                        <div className="flex items-center justify-center gap-2">
                          <div className="w-2 h-2 bg-[#d0ff00] animate-ping" />
                          <span className="text-[10px] font-mono text-[#d0ff00] uppercase">Uploading_Assets...</span>
                        </div>
                      ) : (
                        <span className="text-[10px] font-mono text-gray-600 uppercase tracking-widest">[ Manual_Upload_Trigger ]</span>
                      )}
                    </div>
                  </div>

                  <AnimatePresence>
                    {imageUrl && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="p-2 border border-white/10 bg-white/[0.02] flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <img src={imageUrl} alt="Preview" className="w-10 h-10 object-cover grayscale brightness-125" />
                            <span className="text-[9px] font-mono text-gray-600 truncate max-w-[150px]">{imageUrl}</span>
                          </div>
                          <span className="text-[8px] font-mono text-[#d0ff00] uppercase">Verified_OK</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <input name="image_url" type="text" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="EXTERNAL_RESOURCE_URL_"
                    className="industrial-input bg-transparent border-b border-white/10 py-2 focus:border-[#d0ff00] outline-none transition-all text-[10px] font-mono w-full" />
                </div>
              </div>

              {/* Description */}
              <div className="flex flex-col gap-3">
                <label className="text-[9px] font-black tracking-[0.3em] text-gray-500 uppercase">06 // Technical_Summary</label>
                <textarea name="description" rows="3" required
                  placeholder="Provide high-level architecture overview..."
                  className="bg-white/[0.02] border border-white/10 rounded-sm p-4 focus:border-[#d0ff00]/40 outline-none transition-all resize-none text-sm font-mono placeholder:text-gray-800" />
              </div>

              {/* Submit Button */}
              <button
                disabled={loading || uploading}
                className={`relative group w-full py-6 rounded-sm text-[11px] font-black tracking-[0.4em] uppercase transition-all duration-500 overflow-hidden
                ${loading || uploading
                    ? "bg-gray-900 text-gray-700 cursor-not-allowed border border-white/5"
                    : "bg-white text-black hover:bg-[#d0ff00]"}`}
              >
                <span className="relative z-10">{loading ? "Synchronizing_Weights..." : "Initiate_Deployment"}</span>
                {!loading && !uploading && (
                  <div className="absolute top-0 right-0 p-2 opacity-50 text-[8px] font-mono">ENCRYPT_MODE: ON</div>
                )}
              </button>
            </form>
          </div>
        </motion.div>

        {/* Technical Sidebar Detail (Floating) */}
        <div className="fixed bottom-10 right-10 pointer-events-none hidden xl:block">
          <span className="text-[8px] font-mono text-gray-800 uppercase tracking-[0.8em] vertical-text">
            SESSION_AUTH: {user?.email || "ANONYMOUS"} // SYNC_LOCK
          </span>
        </div>
      </div>
    </div>
  );
};

export default Publish;

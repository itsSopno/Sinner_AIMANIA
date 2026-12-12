import { useState, useEffect, useContext } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LenisScroll from "../LenisScroll";
import { AuthContext } from "../Authcontext";
import Note from "../Component/NOTE/Note";
import Loading from "../Component/Loading/loading";
import { Link } from "react-router";
import HomeSections from "../Component/House/HomeSections";
import Model2nd from "../Component/2nd model/Model2nd";
import About from "../Component/About us/About";
import PrivacyTerms from "../Component/PrivacyTerms/PrivacyTerms";
import "./app.css"
import KymaHero from "../Component/Kyma/kyma";
import HistorySection from "../History/History";
import AgenticSection from "../Component/AgenticSection/Agentic";
import Plans from '../Component/plans/Plan'
function Body() {
  const { user } = useContext(AuthContext);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isLoading) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Smooth Reveal for all sections
      gsap.utils.toArray("section").forEach((section) => {
        gsap.from(section, {
          scrollTrigger: {
            trigger: section,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
          opacity: 0,
          y: 30,
          duration: 1,
          ease: "power2.out",
        });
      });
    });
    return () => ctx.revert();
  }, [isLoading]);

  // const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
  // const charVariant = {
  //   hidden: { opacity: 0, y: 20 },
  //   show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  // };

  if (isLoading) return <Loading onComplete={() => setIsLoading(false)} />;

  return (
    <main className="transition-colors duration-500 overflow-x-hidden font-sans">
      <LenisScroll />



      <KymaHero></KymaHero>
      {/* <HISTORY SECTION ></HISTORY> */}
      <HistorySection></HistorySection>


      <HomeSections />



      {/* Section 02: Evolution - Glassmorphism (Theme Safe) */}
      <AgenticSection></AgenticSection>
      {/* Section 03: Cards - Neutral Indigo & Slate */}
      <Plans></Plans>
      <section className="privacy">
        <PrivacyTerms></PrivacyTerms>
      </section>
      {/* User Section */}
      {/* <section className="py-24 px-8 border-t border-zinc-200/10">
        <div className="max-w-7xl mx-auto">
          {user ? (
            <Model2nd />
          ) : (
            <div className="text-center py-24 opacity-40">
              <h2 className="text-2xl md:text-4xl font-light tracking-[0.3em] uppercase">Private Repository</h2>
              <p className="mt-4 text-sm text-zinc-500 italic">Please login to view your workspace</p>
            </div>
          )}
        </div>
      </section> */}

      <About />
    </main>
  );
}

export default Body;
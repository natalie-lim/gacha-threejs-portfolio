import { useState } from "react";
import Prize3D from "../components_3D/prize";
import PackingPlanner from "./PackingPlanner";

// Placeholder entries: swap in real titles, blurbs and links.
const PROJECTS = [
  {
    title: "packing planner",
    blurb: "know where everything is in your suitcase",
    page: "packing",
  },
  { title: "project two", comingSoon: true },
  { title: "project three", comingSoon: true },
];

function ProjectsPage() {
  const [showPrize, setShowPrize] = useState(true);
  const [revealed, setRevealed] = useState(false);
  const [openPage, setOpenPage] = useState(null);

  function handleBurst() {
    setRevealed(true);
    // Let the shell halves finish flying apart before yanking the canvas.
    setTimeout(() => setShowPrize(false), 900);
  }

  if (openPage === "packing") {
    return <PackingPlanner onBack={() => setOpenPage(null)} />;
  }

  return (
    <div className="w-full my-24">
      {showPrize && <Prize3D onBurst={handleBurst} color="#4CC9F0" />}

      <div className="flex flex-col items-start justify-center mx-6 md:mx-12 gap-8 md:gap-16">
        <div
          style={{
            opacity: revealed ? 1 : 0,
            transform: revealed ? "translateY(0)" : "translateY(16px)",
            transition: "opacity 0.6s ease 0.2s, transform 0.6s ease 0.2s",
          }}
        >
          <p className="font-semibold text-2xl md:text-4xl text-[#0e4749]">
            Projects
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 w-full">
          {PROJECTS.map((p, i) => {
            const Tag = p.comingSoon ? "div" : "button";
            return (
            <Tag
              key={p.title}
              {...(p.comingSoon
                ? { "aria-disabled": true }
                : { onClick: () => setOpenPage(p.page) })}
              className={`aspect-square flex flex-col p-4 md:p-5 rounded-lg ${
                p.comingSoon
                  ? "justify-center items-center text-center bg-[#89a894]/30 text-[#0e4749]/60 cursor-not-allowed"
                  : "justify-end items-start text-left bg-[#89a894] text-white hover:scale-105"
              }`}
              style={{
                opacity: revealed ? 1 : 0,
                transform: revealed ? undefined : "translateY(16px)",
                transition: `opacity 0.5s ease ${0.3 + i * 0.1}s, transform 0.3s ease`,
              }}
            >
              {p.comingSoon ? (
                <p className="font-semibold text-lg md:text-xl">coming soon!</p>
              ) : (
                <>
                  <p className="font-semibold text-lg md:text-xl">{p.title}</p>
                  <p className="text-sm md:text-base">{p.blurb}</p>
                </>
              )}
            </Tag>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default ProjectsPage;

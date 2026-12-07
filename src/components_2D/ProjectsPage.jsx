import { useState } from "react";
import { Navigate, useMatch, useNavigate } from "react-router-dom";
import Prize3D from "../components_3D/prize";
import PackingPlanner from "./PackingPlanner";
// TODO: swap for a single-phone crop (assets/packing/preview.png).
import packingPreview from "../assets/packing/pack-auto.png";

// `slug` is the URL segment: /projects/<slug>. Projects without a `Page`
// render as a "coming soon" tile and have no route.
const PROJECTS = [
  {
    slug: "packing-planner",
    title: "packing planner",
    blurb: "know where everything is in your suitcase",
    preview: packingPreview,
    Page: PackingPlanner,
  },
  { slug: "project-two", title: "project two", comingSoon: true },
  { slug: "project-three", title: "project three", comingSoon: true },
];

function ProjectsPage() {
  const navigate = useNavigate();
  const [showPrize, setShowPrize] = useState(true);
  const [revealed, setRevealed] = useState(false);

  // Matches /projects/<slug>; null on plain /projects.
  const match = useMatch("/projects/:slug/*");
  const slug = match?.params.slug;

  function handleBurst() {
    setRevealed(true);
    // Let the shell halves finish flying apart before yanking the canvas.
    setTimeout(() => setShowPrize(false), 900);
  }

  if (slug) {
    const project = PROJECTS.find((p) => p.slug === slug && p.Page);
    if (!project) return <Navigate to="/projects" replace />;
    return <project.Page onBack={() => navigate("/projects")} />;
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
            const style = {
              opacity: revealed ? 1 : 0,
              transform: revealed ? undefined : "translateY(16px)",
              transition: `opacity 0.5s ease ${0.3 + i * 0.1}s, transform 0.3s ease`,
            };

            if (p.comingSoon) {
              return (
                <div
                  key={p.slug}
                  aria-disabled="true"
                  className="aspect-square flex justify-center items-center text-center p-4 md:p-5 rounded-lg bg-[#89a894]/30 text-[#0e4749]/60 cursor-not-allowed"
                  style={style}
                >
                  <p className="font-semibold text-lg md:text-xl">
                    coming soon!
                  </p>
                </div>
              );
            }

            return (
              <button
                key={p.slug}
                onClick={() => navigate(`/projects/${p.slug}`)}
                className="relative aspect-square overflow-hidden rounded-lg bg-[#89a894] text-white text-left hover:scale-105"
                style={style}
              >
                {p.preview && (
                  <img
                    src={p.preview}
                    alt={`${p.title} preview`}
                    className="absolute inset-0 w-full h-full object-cover object-top"
                  />
                )}
                {/* Dark fade so the caption stays readable over the photo. */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e4749]/90 via-[#0e4749]/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
                  <p className="font-semibold text-lg md:text-xl">{p.title}</p>
                  <p className="text-sm md:text-base">{p.blurb}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default ProjectsPage;

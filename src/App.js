import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Welcome from "./components_3D/welcome";
import Nav from "./components_2D/Navigation";
import GridOverlay from "./components_2D/GridOverlay";
import About from "./components_2D/About";
import Gacha from "./components_3D/gacha";
import WorkPage from "./components_2D/WorkPage";
import ProjectsPage from "./components_2D/ProjectsPage";

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const isProjectsRoute = location.pathname.replace(/\/$/, "") === "/projects";
  const [isWelcome, setIsWelcome] = useState(() => !isProjectsRoute);
  const [view, setView] = useState("home");

  useEffect(() => {
    if (isProjectsRoute) return undefined;
    const timer = setTimeout(() => setIsWelcome(false), 3500);
    return () => clearTimeout(timer);
  }, [isProjectsRoute]);

  const activeView = isProjectsRoute ? "projects" : view;

  // w-full, not w-screen: 100vw includes the scrollbar's width, which is itself
  // enough to make the page scroll sideways once the content is tall.
  return (
    <div className="w-full min-h-screen overflow-x-hidden overflow-y-auto">
      <GridOverlay />
      {isWelcome ? (
        <Welcome text="hi, my name is natalie!" />
      ) : (
        <div className="relative z-10">
          {/* Below md the row becomes a column, so the gacha machine lands
              under the heading instead of squeezing in beside it. */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-10 px-6 py-20 md:p-24">
            {activeView === "home" && (
              <div className="space-y-6">
                <p className="text-[#0e4749] font-bold text-4xl sm:text-5xl md:text-7xl">
                  nat's gacha machine!{" "}
                </p>
                <p className="font-semibold text-lg md:text-2xl">
                  full-stack • machine learning • agentic systems
                </p>
              </div>
            )}
            {activeView === "about" && <About />}
            {activeView === "work" && <WorkPage />}
            {activeView === "projects" && <ProjectsPage />}
            {(activeView === "home" || activeView === "gacha") && (
              <div className="flex flex-col items-center justify-center">
                <Gacha
                  isFullSize={activeView === "gacha"}
                  onToggleFullSize={(val) => setView(val ? "gacha" : "home")}
                />
              </div>
            )}
          </div>
          <Nav
            isFullSize={activeView === "gacha"}
            onHome={() => {
              setView("home");
              navigate("/");
            }}
            onGacha={() => setView("gacha")}
            onAbout={() => setView("about")}
            onWork={() => setView("work")}
            onProjects={() => navigate("/projects")}
          />
        </div>
      )}
    </div>
  );
}

export default App;

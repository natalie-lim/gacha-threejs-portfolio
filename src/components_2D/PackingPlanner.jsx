import packPhoto from "../assets/packing/pack-photo.png";
import packAuto from "../assets/packing/pack-auto.png";
import plan from "../assets/packing/plan.png";
import rehearseSecurity from "../assets/packing/rehearse-security.png";
import rehearseNight from "../assets/packing/rehearse-night.png";
import rehearseWeight from "../assets/packing/rehearse-weight.png";

const GITHUB = "https://github.com/natalie-lim/packing-planner";

const META = [
  ["My role", "UI implementation (MVP and V1), frontend/backend, LLM integration, lo-fi design in Figma"],
  ["Team", "Eleanor Tsai, Natalie Lim, Prinda Li"],
  ["Built with", "React Native, Expo, Firebase, Claude API"],
  ["Outcome", "A working app that rehearses airport security, the first night and the weight limit before you leave"],
];

const PROBLEMS = [
  ["At security", "Laptop and liquids buried under clothes"],
  ["On the first night", "Charger and pajamas at the bottom of the bag"],
  ["At check-in", "Over the weight limit, unsure what to leave out"],
];

const SECTIONS = [
  {
    label: "pack",
    title: "Add items fast.",
    body: "Reuse items from past trips, or snap a photo and AI fills in the name, weight, and whether it's a liquid or a laptop. You confirm or fix it.",
    img: packPhoto,
    alt: "Taking a photo of a water bottle and the AI-filled item details",
  },
  {
    label: "pack",
    title: "Auto-pack puts every item where it belongs.",
    body: "Liquids and the laptop go to the front pocket, heavy things go low. Or pack it yourself: tap or drag any item to move it.",
    img: packAuto,
    alt: "Suitcase layers before and after auto-pack",
  },
  {
    label: "plan",
    title: "Plan only the moments that matter.",
    body: "Add a flight, a hike, your first night, and attach the items each one needs. The app shows how many of them are buried.",
    img: plan,
    alt: "Adding a moment and the day plan with buried items highlighted",
  },
  {
    label: "rehearse",
    title: "Rehearse airport security before you get there.",
    body: "The app walks through the security belt, flags that your laptop and toiletry bag are buried, and moves them to the front pocket.",
    img: rehearseSecurity,
    alt: "Airport security rehearsal before and after fixing buried items",
  },
  {
    label: "rehearse",
    title: "Rehearse the first night before you arrive.",
    body: "Your charger and pajamas shouldn't be at the bottom of the bag. One tap moves them to the lid pocket.",
    img: rehearseNight,
    alt: "First night rehearsal before and after fixing buried items",
  },
  {
    label: "rehearse",
    title: "Stay under the weight limit without guessing what to cut.",
    body: "Go 1 lb over a carry-on limit and the app suggests what to leave at home, starting with items no planned moment uses.",
    img: rehearseWeight,
    alt: "Weight check going from 16 lb to 13.5 lb",
  },
];

function PackingPlanner({ onBack }) {
  return (
    <div className="w-full my-24 text-[#0e4749]">
      <div className="mx-auto px-6 md:px-12 max-w-5xl space-y-16">
        <div className="space-y-8">
          <button
            onClick={onBack}
            className="bg-[#89a894] text-white px-3 py-1 rounded-lg text-sm md:text-base"
          >
            ← projects
          </button>

          <div className="space-y-3">
            <p className="font-semibold text-3xl md:text-5xl">Packing Planner</p>
            <p className="text-lg md:text-2xl">
              Pack for every moment of your trip, not just the checklist.
            </p>
            <a
              href={GITHUB}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-semibold underline hover:opacity-60 transition-opacity"
            >
              <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.562 21.8 24 17.302 24 12 24 5.373 18.627 0 12 0z" />
              </svg>
              view on GitHub
            </a>
          </div>
        </div>

        {/* Metadata */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 border-t border-[#0e4749]/30 pt-6">
          {META.map(([k, v]) => (
            <div key={k}>
              <p className="uppercase tracking-widest text-sm font-semibold text-[#89a894]">
                {k}
              </p>
              <p className="text-lg">{v}</p>
            </div>
          ))}
        </div>

        {/* Problem */}
        <div className="space-y-6">
          <p className="font-semibold text-2xl md:text-3xl">The problem</p>
          <p className="text-lg md:text-xl max-w-3xl">
            Travelers end up <b>digging through their bags at the worst
            moments</b>, because they pack for <b>what to bring</b>, not for{" "}
            <b>when they'll need it</b>. Checklists tell you what you packed,
            not where it is. We interviewed 5 students who travel regularly,
            and almost all of them had this happen.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {PROBLEMS.map(([h, t]) => (
              <div key={h} className="bg-[#89a894]/30 rounded-lg p-4 md:p-5">
                <p className="font-semibold text-lg">{h}</p>
                <p>{t}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Solution */}
        <div className="space-y-4 max-w-3xl">
          <p className="font-semibold text-2xl md:text-3xl">The idea</p>
          <p className="text-lg md:text-xl">
            Packing Planner knows which layer and pocket every item is in, links
            items to the moments of your trip, and{" "}
            <b>rehearses those moments before you leave</b>.
          </p>
          <ol className="list-decimal pl-6 space-y-1 text-lg">
            <li><b>Pack</b>: see your bag in layers and pockets</li>
            <li><b>Plan</b>: add only the moments that matter</li>
            <li><b>Rehearse</b>: fix buried items before you zip up</li>
          </ol>
        </div>

        {/* Walkthrough */}
        {SECTIONS.map((s) => (
          <div
            key={s.title}
            className="flex flex-col md:flex-row items-center gap-6 md:gap-12"
          >
            <div className="md:w-2/5 space-y-3">
              <p className="uppercase tracking-widest text-sm font-semibold text-[#89a894]">
                {s.label}
              </p>
              <p className="font-semibold text-2xl md:text-3xl">{s.title}</p>
              <p className="text-lg">{s.body}</p>
            </div>
            <img
              src={s.img}
              alt={s.alt}
              className="md:w-3/5 w-full rounded-lg"
              loading="lazy"
            />
          </div>
        ))}

        {/* Contributions */}
        <div className="bg-[#89a894]/30 rounded-lg p-6 md:p-8 space-y-3">
          <p className="font-semibold text-2xl">My contributions</p>
          <p className="text-lg">
            I implemented the MVP and V1 of the app's UI, taking it from a
            Figma prototype to a working React Native app. That included the
            frontend and backend scaffolding (Expo, Firebase login, and a real
            database), the LLM integration that lets Claude identify items from
            a photo through a secure Firebase function, and the core
            functionality of packing, planning and rehearsing a trip. Before
            any code, I also designed the lo-fi screens in Figma.
          </p>
        </div>
      </div>
    </div>
  );
}

export default PackingPlanner;

import Image from "next/image";
import { Icon, Side, Steps } from "./Diagram";
import diagram from "./diagram.module.css";
import lab from "./labProject.module.css";

/** Stand-in for text that isn't mine: the reply a thought gets buried in. */
const Filler = ({ widths }) => widths.map((width, i) => <i key={i} style={{ width: `${width}%` }} />);

const PLACES = [
  ["Notes", "A growing list of unrelated tasks, errands, and ideas.", (
    <ul key="notes" className={lab.noteList}>
      {["Call the dentist", "Paint colors for the hallway", "Order printer paper", "App idea: plan by energy", "Renew my passport", "Birthday gift for Dad", "Return library books"].map((t) => <li key={t}>{t}</li>)}
    </ul>
  )],
  ["AI conversations", "Useful ideas that were difficult to find again.", (
    <div key="chat" className={lab.chat}>
      <p>How should I open the workshop?</p>
      <div><Filler widths={[94, 100, 72]} /><mark>Start with a story, not the agenda.</mark><Filler widths={[98, 88, 60]} /></div>
      <p>Can you shorten this email?</p>
      <div><Filler widths={[90, 66]} /></div>
    </div>
  )],
  ["Texting myself", "Easy to capture, but rarely organized.", (
    <div key="texts" className={lab.texts}>
      <small>Tuesday</small><p>water the plants</p><p>that podcast Priya mentioned</p>
      <small>Friday</small><p>outline workshop deck!!</p><p>dentist??</p>
    </div>
  )],
];

/** Three overlapping places, each running on past its own edge. The contents are examples. */
export function ExistingHabits() {
  return (
    <dl className={lab.places}>
      {PLACES.map(([name, text, content]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{text}</dd>
          <dd aria-hidden="true">{content}</dd>
        </div>
      ))}
    </dl>
  );
}

const REQUIREMENTS = [
  // A pencil, a short checklist, and steps that only go up
  ["Capture first, sort later", "Remove friction at the moment a thought occurs.", "M4.5 19.5l1-4L16.25 4.75l3 3L8.5 18.5ZM14 7l3 3"],
  ["Make today manageable", "Prioritize a realistic workload over endless task lists.", "m4 6.25 1.5 1.5L8.25 5M4 12.25l1.5 1.5L8.25 11M4 18.25l1.5 1.5L8.25 17M12 6.5h8M12 12.5h8M12 18.5h8"],
  ["Reward progress without punishment", "Encourage consistency without making people feel guilty for missing a day.", "M4 19.5h16M5.5 19.5v-4h3.5v4M10.25 19.5v-8.5h3.5v8.5M15 19.5V6h3.5v13.5"],
];

export function Requirements() {
  return (
    <ul className={lab.requirements}>
      {REQUIREMENTS.map(([name, text, path]) => (
        <li key={name}>
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={path} /></svg>
          <div>
            <h4>{name}</h4>
            <p>{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

const CHECK = "m3 8.5 3.25 3.25L13 5";
const DASH = "M4 8h8";

function Scope() {
  return (
    <div className={lab.scope}>
      {[
        ["In the first version", CHECK, ["Quick capture into a Backlog", "Date recognition for upcoming items", "A daily plan with three priority groups", "Habits, a daily reminder, and past days"]],
        ["Left for later", DASH, ["Fitness tracking", "Mood tracking", "Advanced analytics"]],
      ].map(([title, mark, items]) => (
        <div key={title}>
          <h5 className="t-label">{title}</h5>
          <ul className={mark === CHECK ? lab.done : lab.later}>
            {items.map((item) => (
              <li key={item}>
                <svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5"><path d={mark} /></svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h16M14 6l6 6-6 6" /></svg>
);

const CaptureScreens = () => (
  <div className={lab.beforeAfter}>
    <figure>
      <p className="t-label">Before</p>
      <Image src="/images/lab/purrsist-capture-august.png" alt="The first capture screen: “Call the dentist” is typed, and an error asks for a tap on Must-Do, Should-Do or Quick Win before it can be added" width={1760} height={1160} sizes="(max-width: 767px) 100vw, 440px" />
      <figcaption>August 2026, rendered from the original code.</figcaption>
    </figure>
    <Arrow />
    <figure>
      <p className="t-label">After</p>
      <Image src="/images/lab/purrsist-capture-now.png" alt="Capture today: “Call the dentist” in one text field, with an Add button" width={1760} height={1160} sizes="(max-width: 767px) 100vw, 440px" />
    </figure>
  </div>
);

const EVOLUTION = [
  ["Categorizing during capture", "Capture first, organize later", "At first, you had to choose a priority before you could save anything. I removed that step to reduce the cognitive effort required to save a thought.", <CaptureScreens key="screens" />],
  ["Traditional streaks", "Accumulating rewards", "I replaced streaks to encourage people to return without making missed days feel like failure."],
  ["Broader productivity and wellness platform", "Focused daily planning MVP", "I narrowed the idea to validate the core experience before expanding it.", <Scope key="scope" />],
];

/** What changed during development. Every change reads the same way: before, after, why, then the evidence. */
export function Evolution() {
  return (
    <ol className={lab.evolution}>
      {EVOLUTION.map(([before, after, why, evidence]) => (
        <li key={after}>
          <h4><span>{before}</span><span className="sr-only"> became </span><b><Arrow />{after}</b></h4>
          <p>{why}</p>
          {evidence}
        </li>
      ))}
    </ol>
  );
}

const READERS = [
  { label: "Conventional logic", note: ["Renew my passport by ", "January\u00a015"], text: "Recognizes straightforward dates.", date: "Fri, Jan 15" },
  { label: "AI interpretation", note: ["Renew my passport ", "before the end of January"], text: "Interprets more ambiguous language.", date: "Sun, Jan 31" },
];

/** Two ways of reading a date, meeting in the same result. */
export function AiApproach() {
  return (
    <figure className={lab.readers}>
      <ul>
        {READERS.map(({ label, note, text, date }) => (
          <li key={label}>
            <h4 className="t-label">{label}</h4>
            <p className={lab.readerNote}>“{note[0]}<mark>{note[1]}</mark>”</p>
            <p className="t-small">{text}</p>
            <p className={lab.readerDate}>{date}</p>
          </li>
        ))}
      </ul>
      <figcaption>
        <span className="t-label">Shared outcome</span>
        <span>The thought is saved and organized under Upcoming.</span>
      </figcaption>
    </figure>
  );
}

const Routes = () => (
  <span className={lab.routes}>
    <span>With a date<b>Upcoming</b></span>
    <span>Without one<b>Tasks</b></span>
  </span>
);

const Priorities = () => (
  <span className={lab.priorities}>
    {[["One Must-Do", 1], ["Two Should-Dos", 2], ["Three Quick Wins", 3]].map(([name, count]) => (
      <span key={name}>
        {name}
        <span aria-hidden="true">{Array.from({ length: count }, (_, i) => <i key={i} />)}</span>
      </span>
    ))}
    <span className="t-small">Suggested starting points, not limits.</span>
  </span>
);

const JOURNEY = [
  { name: "Capture", text: "Get a thought out of your head without having to categorize it.", icon: <Icon><path d="m5 19 1-4L16.25 4.75l3 3L9 18ZM14 7l3 3" /></Icon> },
  { name: "Organize", text: "Purrsist recognizes dates and routes items to the appropriate place.", added: true, more: <Routes />, icon: <Icon><path d="M12 4c.6 4.6 3.4 7.4 8 8-4.6.6-7.4 3.4-8 8-.6-4.6-3.4-7.4-8-8 4.6-.6 7.4-3.4 8-8Z" /></Icon> },
  { name: "Prioritize", text: "Decide what matters today using the flexible 1–2–3 task structure.", more: <Priorities />, icon: <Icon><path d="M4.5 4.5h15v15h-15ZM8.5 12.25l2.5 2.5 4.75-5.5" /></Icon> },
];

/** The recording beside it, told in three steps. */
export const Journey = () => <div className={lab.journey}><Steps steps={JOURNEY} /></div>;

const CONSIDERATIONS = [
  {
    name: "Transparency",
    text: "Show users how the system interpreted their input.",
    detail: "A confirmation shows the date, and says when AI picked it.",
    icon: <Icon><path d="M2.75 12S6 5.75 12 5.75 21.25 12 21.25 12 18 18.25 12 18.25 2.75 12 2.75 12ZM12 9.25a2.75 2.75 0 1 0 0 5.5 2.75 2.75 0 0 0 0-5.5Z" /></Icon>,
    image: ["/images/lab/purrsist-detail-date.png", "Confirmation in the app: Scheduled for Sun, Feb 14. AI picked this date from your note."],
  },
  {
    name: "Control",
    text: "Allow users to change or override decisions.",
    detail: "You can edit, promote, or archive any item, and set its priority.",
    icon: <Icon><path d="M4 7.5h9M18 7.5h2M4 16.5h2M11 16.5h9M15.5 5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM8.5 14a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z" /></Icon>,
    image: ["/images/lab/purrsist-detail-priority.png", "Promoting a task in the app, with a choice of Must-Do, Should-Do or Quick Win"],
  },
  {
    name: "Reliability",
    text: "Avoid losing captured information when AI processing fails.",
    detail: "If AI can’t return a date, the thought still saves to the Backlog.",
    icon: <Icon><path d="M12 3.5 5 6v5.5c0 4.25 2.9 7.5 7 9 4.1-1.5 7-4.75 7-9V6ZM8.75 12l2.25 2.25 4.25-4.5" /></Icon>,
    image: ["/images/lab/purrsist-detail-fallback.png", "The Backlog in the app: “Renew my passport before the end of January” saved under Tasks, without a date"],
  },
];

export function Considerations() {
  return (
    <ul className={lab.considerations}>
      {CONSIDERATIONS.map(({ name, text, detail, icon, image }) => (
        <li key={name}>
          <div className={lab.proof}>
            <Image src={image[0]} alt={image[1]} width={1760} height={1160} sizes="(max-width: 767px) 100vw, 480px" />
          </div>
          <div className={lab.considerationText}>
            <h4>{icon}{name}</h4>
            <p>{text}</p>
            <p className="t-small">{detail}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** counts: [number, what's drawn above it]. The fourth week is the missed one. */
const Weeks = ({ counts, unit }) => (
  <ol className={lab.weeks}>
    {counts.map(([count, cat], i) => (
      <li key={i} className={i === 3 ? lab.missed : undefined}>
        {cat && <Image src={`/images/lab/purrsist-cat-${cat}.svg`} alt="" width={64} height={64} unoptimized />}
        <b>{count}</b>
        <span className="sr-only">{unit}</span>
        <span>{i === 3 ? "Missed" : `Week ${i + 1}`}</span>
      </li>
    ))}
  </ol>
);

/** The same five weeks, counted two ways. */
export function ProgressComparison() {
  return (
    <figure className={`${diagram.rows} ${lab.comparison}`}>
      <div className={diagram.sides}>
        <Side label="Progress that resets" title="Streaks" text="One missed week and the count starts over.">
          <Weeks counts={[[1], [2], [3], [0], [1]]} unit="weeks in a row" />
        </Side>
        <Side label="Progress that adds up" title="Rescued cats" text="A missed week adds nothing and takes nothing away.">
          <Weeks counts={[[1, "mochi"], [2, "biscuit"], [3, "noodle"], [3], [4, "pickles"]]} unit="cats" />
        </Side>
      </div>
      <figcaption className="t-small">Illustration of the idea, not usage data.</figcaption>
    </figure>
  );
}

export function CatCollection() {
  return (
    <figure className={lab.cats}>
      <div>
        <Image src="/images/lab/purrsist-rescue.png" alt="A notification in the app: Mochi joined the Collection this week" width={1760} height={1160} sizes="(max-width: 767px) 100vw, 440px" />
        <Image src="/images/lab/purrsist-cats.png" alt="The Collection, with six illustrated rescue cats named Bean, Toast, Pickles, Noodle, Biscuit and Mochi" width={1216} height={984} sizes="(max-width: 767px) 100vw, 620px" />
      </div>
      <figcaption><b>In active development.</b> This is the intended experience, shown with example cats and dates.</figcaption>
    </figure>
  );
}

const PROCESS = [
  { name: "Define", text: "Strategy, requirements, and MVP scope.", icon: <Icon><path d="M6 3.75h12v16.5H6ZM9 8h6M9 11.5h6M9 15h3.5" /></Icon> },
  { name: "Build and refine", text: "Prototypes and interactions, with Claude Code.", icon: <Icon><path d="m8.5 7.5-4.5 4.5 4.5 4.5M15.5 7.5l4.5 4.5-4.5 4.5" /></Icon> },
  { name: "Design system", text: "Semantic tokens, reusable components, and Storybook.", icon: <Icon><path d="M4.5 4.5h6v6h-6ZM13.5 4.5h6v6h-6ZM4.5 13.5h6v6h-6ZM13.5 13.5h6v6h-6Z" /></Icon> },
  { name: "Connect", text: "Sign-in, data storage, and AI date recognition.", icon: <Icon><ellipse cx="12" cy="6.5" rx="7" ry="2.75" /><path d="M5 6.5v11c0 1.5 3.1 2.75 7 2.75s7-1.25 7-2.75v-11M5 12c0 1.5 3.1 2.75 7 2.75S19 13.5 19 12" /></Icon> },
  { name: "Deploy", text: "GitHub, Vercel, and an installable web app.", icon: <Icon><path d="M12 16V4.5M7.5 9 12 4.5 16.5 9M5 15v4.5h14V15" /></Icon> },
];
export const Process = () => <Steps steps={PROCESS} columns={5} />;

const DECISIONS = [
  ["An installable web app", "One build works in any browser, on any device. On a home screen, the day’s plan stays as close as a paper list."],
  ["A managed backend", "Supabase handles accounts and storage, and limits each person to their own data."],
];

export function Decisions() {
  return (
    <dl className={lab.decisions}>
      {DECISIONS.map(([name, text]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd className="t-small">{text}</dd>
        </div>
      ))}
    </dl>
  );
}

export function NextSteps() {
  return (
    <div className={lab.columns}>
      <div>
        <h3 className="t-card">What I’ll do next</h3>
        <ol className={lab.numbered}>
          <li>Complete the cat collection experience.</li>
          <li>Complete the daily email digest.</li>
          <li>Conduct first-time usability sessions followed by longitudinal product testing.</li>
        </ol>
      </div>
      <div>
        <h3 className="t-card">What I want to find out</h3>
        <ol className={lab.numbered}>
          <li>Does low-friction capture encourage people to use the product consistently?</li>
          <li>Does the daily task structure make prioritization easier?</li>
          <li>Does automatic organization help people return to important information?</li>
          <li>Does positive reinforcement encourage people to return without adding pressure?</li>
        </ol>
      </div>
    </div>
  );
}

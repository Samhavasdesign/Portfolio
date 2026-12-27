import AskSamButton from "@/components/AskSamButton";

const STRENGTHS = [
  {
    title: "Product strategy",
    body: "Defining the right problems to solve through research, business goals, and experimentation.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9.5" />
        <circle cx="12" cy="12" r="5.75" />
        <circle cx="12" cy="12" r="2" />
      </>
    ),
  },
  {
    title: "Design systems",
    body: "Building scalable components and patterns that help teams move faster.",
    icon: (
      <path d="M12 2.5l3.2 3.2L12 8.9 8.8 5.7zM5.7 8.8l3.2 3.2-3.2 3.2L2.5 12zM18.3 8.8l3.2 3.2-3.2 3.2-3.2-3.2zM12 15.1l3.2 3.2-3.2 3.2-3.2-3.2z" />
    ),
  },
  {
    title: "Design to production",
    body: "Using AI-assisted workflows to take ideas from early prototypes to production-ready code.",
    icon: <path d="M7.5 6.5L2 12l5.5 5.5M16.5 6.5L22 12l-5.5 5.5M14 4l-4 16" />,
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="home-section split-section" aria-labelledby="process-heading">
      <div className="split-col" data-reveal="header">
        <h2 id="process-heading" className="t-section">How I work</h2>
        <div className="split-copy">
          <p className="t-body">
            My design process is hands-on and iterative. I talk to users early, turn ideas into
            something people can actually try, and refine things as I go. Often, that means having a
            working prototype within a few days.
          </p>
          <p className="t-body">
            People don’t always use products the way we expect them to, which is why I like testing
            ideas early. I’m at my best when there’s a problem to figure out, whether that’s
            building something from scratch or making a complicated product easier to use.
          </p>
        </div>
        <div className="process-chat">
          <p className="t-body">Curious to learn more?</p>
          <AskSamButton />
        </div>
      </div>

      <div className="split-col glow-group">
        <ul className="info-card-list" data-reveal="cards">
          {STRENGTHS.map(({ title, body, icon }) => (
            // Focusable so the keyboard can reveal the text too
            <li key={title} className="info-card info-card--reveal" tabIndex={0}>
              <h3 className="info-card-title">
                <svg
                  aria-hidden="true"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {icon}
                </svg>
                {title}
              </h3>
              <div className="info-card-more">
                <p className="t-body">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

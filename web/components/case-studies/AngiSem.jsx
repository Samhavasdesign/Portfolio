import Image from "next/image";
import { Body, Grid, Insight, Metrics, Note, Reflection, StorySection, TallImage } from "./CaseStudyParts";
import ZoomFigure from "./ZoomFigure";
import styles from "./caseStudy.module.css";

function Variant({ src, alt, label, heading, rows }) {
  return (
    <div className={`${styles.card} ${styles.variant}`}>
      <Image src={src} alt={alt} width={1920} height={1080} />
      <p className="t-label">{label}</p>
      <h3 className="t-card">{heading}</h3>
      <p className="t-small">Compared to control</p>
      <Metrics rows={rows} />
    </div>
  );
}

function Results({ label, rows }) {
  return (
    <div className={styles.card}>
      <h3 className="t-label">{label}</h3>
      <Metrics rows={rows} />
    </div>
  );
}

export default function AngiSem() {
  return (
    <>
      <StorySection
        id="overview"
        label="Overview"
        lede="A multi-phase experimentation project to redesign Angi’s SEM landing page — the first brand touchpoint for 5 million paid search visitors a year. What started as a straightforward A/B test became a rigorous, two-year investigation into why users bounce, what actually builds trust, and the tension between engagement and conversion."
      >
        <Grid min={300}>
          <Note label="The context">
            Angi’s SEM landing page was bleeding revenue. Paid search pages attracted over 5 million visitors a year and had been performing well — until late 2021, when conversion dropped from 13% to 9% as post-pandemic behavior shifted. The bounce rate climbed to 77%, representing roughly $2.16 million in lost revenue every month. The page itself was sparse: a headline, a ZIP code field, a button. Users who weren’t ready to immediately submit a service request had nowhere to go but back. My team was tasked with fixing it.
          </Note>
          <Note label="My role">
            I led design on this project alongside a fellow designer, a PM, an engineering manager, a user researcher, and a team of engineers. I owned the end-to-end design process across both phases — from competitive analysis and hypothesis formation through wireframing, A/B test design, and the full page reconceptualization. This was my crash course in data-driven design.
          </Note>
        </Grid>

        <ZoomFigure
          src="/images/work/KELPpagefinal.png"
          alt="Final Angi landing page design on desktop and mobile"
          width={1521}
          height={1034}
          label="The final design"
        />

        <Insight>
          The page had a single conversion path for two completely different users — one ready to hire a pro today, and one still figuring out if they even need one. Until we designed for both, we couldn’t win.
        </Insight>

        <Grid>
          <ZoomFigure
            src="/images/work/SEM-overview.png"
            alt="User journey from paid search to landing page to service request path, with a 77% bounce rate"
            width={2018}
            height={701}
            ratio="16 / 10"
            fit="contain"
            caption="Top of funnel user journey"
          />
          <ZoomFigure
            src="/images/work/SEM-visual.png"
            alt="The original landing page: a headline, a ZIP code field and a button"
            width={3489}
            height={2103}
            ratio="16 / 10"
            caption="SEM LP = the gateway to the Angi experience"
          />
        </Grid>
      </StorySection>

      <StorySection
        id="phase-1"
        label="Phase 1"
        heading="We optimized the interface."
      >
        <Body>
          Leadership needed to see movement fast. Before we had a chance to do SEM-specific research, we were already in testing.
        </Body>

        <Grid min={260}>
          <Note card label="The plan">
            Working with our PM and stakeholders, we aligned on a clear plan of attack: optimize the SEM landing page through a series of A/B tests against the control using component-based design. The goal was to engage users earlier in the funnel and give them enough context to move forward — without overwhelming them into bouncing.
          </Note>
          <Note card label="Hypothesis">
            If the SEM page becomes more visually engaging, clearly communicates value, and incorporates known trust builders, then user engagement will increase and bounce rate will decrease.
          </Note>
          <Note card label="Success metrics">
            We defined three success metrics going in: reducing bounce rate was the primary goal — we were targeting a 15% reduction — with increasing SR conversion rate and SR continuation rate as secondary metrics. Having targets set before testing meant we could evaluate results honestly rather than retrofitting a narrative afterward.
          </Note>
        </Grid>

        <Body>
          With the goalpost set, we ran three variants simultaneously.
        </Body>

        <Grid>
          <Variant
            src="/images/work/Variant-B-1.png"
            alt="Variant B landing page with value props and trust builders"
            label="Variant B"
            heading="Value props + trust builders"
            rows={[
              ["Bounce rate", "▲ 16.8%", true],
              ["SR submits", "▼ 2.7%", true],
              ["SR CVR", "▼ 2.8%", true],
            ]}
          />
          <Variant
            src="/images/work/Variant-C-1.png"
            alt="Variant C landing page with only a hero image and headline"
            label="Variant C"
            heading="Hero only"
            rows={[
              ["Bounce rate", "Flat"],
              ["SR submits", "▼ 0.9%", true],
              ["SR CVR", "Flat"],
            ]}
          />
        </Grid>

        <Grid>
          <ZoomFigure
            src="/images/work/Variant-B-2.png"
            alt="Variant B beside the control and Variant C: bounce rate up 16.8%, SR submits down 2.7%, SR CVR down 2.8%"
            width={1920}
            height={1080}
            caption="Variant B against the control"
          />
          <ZoomFigure
            src="/images/work/Variant-C-2.png"
            alt="Variant C beside the control and Variant B: bounce rate flat, SR submits down 0.9%, SR CVR flat"
            width={1920}
            height={1080}
            caption="Variant C against the control"
          />
        </Grid>

        <Grid min={300}>
          <Note label="What we learned">
            Neither variant won. Variant B added value props and trust builders below the fold — it actually increased bounce rate by 16.8% and hurt SR submits. Variant C stripped everything down to a hero image and headline — it was flat against control.
          </Note>
          <Note label="The insight">
            A SEM landing page is its own unique context. Assuming what resonates on other pages will transfer here is like comparing apples to oranges — and we lost several test cycles learning that the hard way.
          </Note>
        </Grid>
      </StorySection>

      <StorySection
        id="phase-2"
        label="Phase 2"
        heading="Research exposed a deeper problem."
      >
        <Body>
          We needed to stop guessing. We commissioned a dedicated UXR study — 4 SEM ad variants and 5 landing page designs, tested with 50 participants across relevance, trustworthiness, confidence, and likelihood to enter a ZIP code.
        </Body>

        <ZoomFigure
          src="/images/work/SEMresearch.png"
          alt="SEM Ads &amp; Landing Page Study: 4 ad variants and 5 landing page designs"
          width={5760}
          height={3240}
        />

        <Grid min={300}>
          <Note label="Key insights">
            The research gave us three things we hadn’t had before. Certain design components build trust — specifically the Angi brand itself, job-tailored imagery, and numbers indicating Angi’s success. Most users expected to see a list of pros after proceeding, regardless of which ad or landing page they came from. And the main bounce reasons came down to two things: wanting more information before committing, or aversion to the Angi brand.
          </Note>
          <Note label="What we tried next">
            Armed with those findings, we ran a new round of isolated variant tests — keyword copy, hero card treatment, headline copy, value props in the hero. The research also surfaced something that reframed the Phase 1 results: most users weren’t scrolling past the fold at all, and when they did, there was little indication they were actually reading. Content volume wasn’t the answer.
          </Note>
        </Grid>

        <Grid>
          <ZoomFigure
            src="/images/work/Postresearch-1.png"
            alt="Headline copy test"
            width={1920}
            height={1080}
            caption="Headline copy test"
          />
          <ZoomFigure
            src="/images/work/Postresearch-2.png"
            alt="Keyword copy test"
            width={1920}
            height={1080}
            caption="Keyword copy test"
          />
          <ZoomFigure
            src="/images/work/Postresearch-3.png"
            alt="Hero card test"
            width={1920}
            height={1080}
            caption="Hero card test"
          />
          <ZoomFigure
            src="/images/work/Postresearch-4.png"
            alt="Hero value props test"
            width={1920}
            height={1080}
            caption="Hero value props test"
          />
        </Grid>

        <Insight label="What we learned">
          None of the isolated tests demonstrated a significant improvement in key metrics compared to the control. The surface-level variables weren’t the problem. Something structural needed to change.
        </Insight>
      </StorySection>

      <StorySection
        id="phase-3"
        label="Phase 3"
        heading="We redesigned around user intent."
      >
        <Body>
          The isolated tests stalling forced a harder question. We weren’t going to optimize our way out of this. The real problem was structural: the page only gave users one way to engage — enter a ZIP and start a service request. That worked for users ready to hire. It did nothing for the other half.
        </Body>

        <Grid min={260}>
          <Note card label="The problem">
            Research revealed that 50% of users landing on the SEM page were ready to convert. The other 50% were in a browsing mindset — researching costs, comparing options, not ready to hire. The existing page served only one of those users. Until we designed for both, we couldn’t win.
          </Note>
          <Note card label="New hypothesis">
            If we leverage content tailored to a specific job to support users at varying levels of readiness, then we will reduce bounce rates and achieve higher 42-day conversion compared to the standard SR path.
          </Note>
          <Note card label="Success metrics">
            We also added a new metric: 42-day CVR. Single-session CVR was the wrong lens for half our audience. Users in the browsing mindset weren’t going to convert in the same session — but they might come back. We needed to measure that.
          </Note>
        </Grid>

        <Body>
          We partnered with leadership and the Angi content team on a full reconceptualization. Two strong concepts emerged from content mapping work. The Fishing model — a hub-and-spoke page ordered from strong to weak user intent, with modules users could self-select into. And the Step by Step model — a page that walked users through four stages of project preparation before connecting them with a pro. I wireframed both and presented them to stakeholders to secure alignment before moving into testing.
        </Body>

        <Grid>
          <ZoomFigure
            src="/images/work/Newconcept-1.png"
            alt="Fishing model: content map"
            width={3840}
            height={2160}
            caption="Fishing: content map"
          />
          <ZoomFigure
            src="/images/work/Newconcept-2.png"
            alt="Fishing model: wireframes"
            width={3840}
            height={2160}
            caption="Fishing: wireframes"
          />
          <ZoomFigure
            src="/images/work/Newconcept-3.png"
            alt="Step by Step model: content map"
            width={3840}
            height={2160}
            caption="Step by Step: content map"
          />
          <ZoomFigure
            src="/images/work/Newconcept-4.png"
            alt="Step by Step model: wireframes"
            width={3840}
            height={2160}
            caption="Step by Step: wireframes"
          />
        </Grid>

        <h3 className="t-card">Final concept: stepped approach</h3>

        <Body>
          In order to meet users where they are, the page outlines steps for users to go through in order to provide all of the information they needed before contacting a pro.
        </Body>

        <TallImage
          src="/images/work/SEMfullpage-final-light.webp"
          alt="Full page design of the stepped approach, desktop and mobile"
          width={1920}
          height={7420}
        />

        <ZoomFigure
          src="/images/work/summary-1.png"
          alt="Phase 3 test and control on phones: bounce rate down 26.9%, SR CVR down 33.51%, 42-day CVR down 34.5%"
          width={5760}
          height={3240}
          caption="Stepped approach (test) next to the original page (control)"
        />

        <Grid>
          <Results
            label="Engagement went up"
            rows={[
              ["Bounce rate", "▼ 26.9%"],
              ["CTR on content modules", "62.6%"],
              ["Scroll rate", "45.81%"],
              ["Average time on page", "2.28 minutes"],
            ]}
          />
          <Results
            label="Conversion went down"
            rows={[
              ["SR CVR", "▼ 33.51%", true],
              ["42-day CVR", "▼ 34.5%", true],
            ]}
          />
        </Grid>

        <Note label="What we learned">
          The new page worked — at least half of what we set out to do. Bounce rate dropped 26.9%. CTR on content modules hit 62.6%. Scroll rate reached 45.81% and average time on page was 2.28 minutes. Users were genuinely engaged. But SR CVR dropped 33.51% and 42-day CVR dropped 34.5%. Of the users who did engage, 30.6% entered the SR path directly — but 54.1% of those who scrolled to project costs then exited, signaling they were still in consideration mode, not ready to convert in the same session.
        </Note>

        <Insight>
          The users who engaged most deeply with our content were the least likely to convert that session. That wasn’t a design failure — it was a targeting problem we hadn’t named yet.
        </Insight>
      </StorySection>

      <StorySection
        id="outcome"
        label="Outcome"
        heading="Not a clean win — something more valuable."
      >
        <Body>
          Two years of rigorous testing reshaped how we understood SEM user behavior. We established that the page serves two distinct user types with fundamentally different needs — and that designing for both requires rethinking what success looks like. Engagement and immediate conversion are in tension by design on this page. Ironically, the findings led us away from the original SEM page entirely. The reconceptualized experience launched as a standalone product for high-consideration categories — roofing, HVAC, major renovations — where users genuinely need more information before committing to a pro.
        </Body>
      </StorySection>

      <StorySection
        id="reflection"
        label="Reflection"
        heading="Looking back"
      >
        <Reflection
          differently="Start with SEM-specific research before running a single test. We assumed learnings from other page contexts would transfer — they didn’t. The SEM landing page is a unique moment in the funnel with its own psychology, and we lost several test cycles to assumptions we could have invalidated in week one with a targeted study. I’d also push harder to reframe the success metric earlier. Bounce rate and single-session CVR are in tension by design on a page that serves both ready-to-convert and still-researching users. Until we added 42-day CVR as a metric, we were measuring the wrong thing for half our audience."
          protect="The decision to go back to fundamentals when the isolated tests stalled. It would have been easier to keep tweaking variants. Instead we did the harder thing — content mapping, concept development, stakeholder alignment, full wireframes — and came out with a much more honest understanding of the problem. That’s the work that actually moved the team forward."
        />
      </StorySection>
    </>
  );
}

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
        lede="A two-year redesign of Angi’s SEM landing page, the first brand touchpoint for 5 million paid search visitors a year. What started as a straightforward A/B test became an investigation into why users bounce, what builds trust, and the tension between engagement and conversion."
      >
        <Grid min={300}>
          <Note label="The context">
            The page had been performing well until late 2021, when conversion dropped from 13% to 9% and the bounce rate climbed to 77% — roughly $2.16 million in lost revenue every month. It was sparse: a headline, a ZIP code field, a button. Users who weren’t ready to submit a service request (SR) had nowhere to go but back.
          </Note>
          <Note label="My role">
            I led design alongside a fellow designer, a PM, an engineering manager, a user researcher, and a team of engineers. I owned the end-to-end process, from competitive analysis and hypotheses through wireframes, A/B test design, and the full page reconceptualization.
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
          Leadership needed to see movement fast, so we were already testing before we had a chance to do SEM-specific research.
        </Body>

        <Grid>
          <Note card label="Hypothesis">
            If the page is more visually engaging, clearly communicates value, and uses known trust builders, engagement will go up and bounce rate will go down.
          </Note>
          <Note card label="Success metrics">
            A 15% lower bounce rate was the primary goal, with SR conversion and continuation as secondary metrics. We set targets before testing so we could judge the results honestly.
          </Note>
        </Grid>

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

        <Note label="What we learned">
          Neither variant won. We assumed that what resonates on other pages would transfer here, and we lost several test cycles learning that a SEM landing page is its own unique context.
        </Note>
      </StorySection>

      <StorySection
        id="phase-2"
        label="Phase 2"
        heading="Research exposed a deeper problem."
      >
        <Body>
          We needed to stop guessing, so we commissioned a dedicated UXR study: 4 SEM ad variants and 5 landing page designs, tested with 50 participants.
        </Body>

        <ZoomFigure
          src="/images/work/SEMresearch.png"
          alt="SEM Ads &amp; Landing Page Study: 4 ad variants and 5 landing page designs"
          width={5760}
          height={3240}
        />

        <Grid min={300}>
          <Note label="Key insights">
            The Angi brand, job-tailored imagery, and numbers showing Angi’s success build trust. Users bounced because they wanted more information before committing, or had an aversion to the brand. And most never scrolled past the fold.
          </Note>
          <Note label="What we tried next">
            We ran a new round of isolated tests on headline copy, keyword copy, the hero card, and value props in the hero.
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
          None of the isolated tests significantly improved key metrics. We had been testing surface-level variables, and something structural needed to change.
        </Insight>
      </StorySection>

      <StorySection
        id="phase-3"
        label="Phase 3"
        heading="We redesigned around user intent."
      >
        <Body>
          Half of the users landing on the page were ready to convert. The other half were in a browsing mindset — researching costs, comparing options, not ready to hire. The page only gave users one way to engage, so it did nothing for that second group.
        </Body>

        <Grid>
          <Note card label="New hypothesis">
            If we tailor content to the job and support users at different levels of readiness, we will reduce bounce rate and raise 42-day conversion.
          </Note>
          <Note card label="New success metric">
            42-day CVR. Users in the browsing mindset weren’t going to convert in the same session, but they might come back. We needed to measure that.
          </Note>
        </Grid>

        <Body>
          With leadership and the Angi content team, we developed two concepts, which I wireframed and presented to stakeholders. Fishing was a hub-and-spoke page with modules users could self-select into. Step by Step walked users through four stages of project preparation before connecting them with a pro.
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
          The page outlines steps that give users the information they need before contacting a pro, so it meets them where they are.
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
          Users were genuinely engaged, but fewer converted. Of those who engaged, 30.6% entered the SR path directly. But 54.1% of those who scrolled to project costs then exited, a sign they were still in consideration mode.
        </Note>

        <Insight>
          The users who engaged most deeply with our content were the least likely to convert that session. We had bet that they would come back and convert within 42 days. They didn’t: 42-day conversion fell 34.5%. The content was working, but for people who were still deciding whether to hire at all.
        </Insight>
      </StorySection>

      <StorySection
        id="outcome"
        label="Outcome"
        heading="Not a clean win — something more valuable."
      >
        <Body>
          Two years of testing showed that the page serves two types of users with fundamentally different needs, and that one page couldn’t raise engagement and conversion together. The findings led us away from the original SEM page entirely: the new experience launched as a standalone product for high-consideration categories like roofing, HVAC, and major renovations, where users need more information before committing to a pro.
        </Body>
      </StorySection>

      <StorySection
        id="reflection"
        label="Reflection"
        heading="Looking back"
      >
        <Reflection
          differently="Start with SEM-specific research before running a single test. A targeted study could have invalidated our assumptions in week one. I’d also reframe the success metric earlier: until we added 42-day CVR, we were measuring the wrong thing for half our audience."
          protect="The decision to go back to fundamentals when the isolated tests stalled. It would have been easier to keep tweaking variants. The harder path gave us a much more honest understanding of the problem."
        />
      </StorySection>
    </>
  );
}

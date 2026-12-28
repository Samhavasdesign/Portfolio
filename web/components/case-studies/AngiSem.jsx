import Image from "next/image";
import { Body, Grid, Insight, Note, Reflection, Stack, StorySection, TallImage } from "./CaseStudyParts";
import ZoomFigure from "./ZoomFigure";
import styles from "./caseStudy.module.css";

/** Shows part of an image. `crop` is [x, y, width, height] in the image's own pixels. */
function Crop({ src, alt, width, height, crop: [x, y, w, h] }) {
  const percent = (n) => `${(n / w) * 100}%`;
  return (
    <div className={styles.crop} style={{ aspectRatio: `${w} / ${h}` }}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        style={{ width: percent(width), marginLeft: percent(-x), marginTop: percent(-y) }}
      />
    </div>
  );
}

/** results: [metric, what happened, isWorse], read as one sentence. */
function Version({ image, label, heading, changes, results }) {
  return (
    <div className={`${styles.card} ${styles.version}`}>
      <div className={styles.phone}><Crop {...image} /></div>
      <p className="t-label">{label}</p>
      <h3 className="t-card">{heading}</h3>
      <ul className={`t-small ${styles.list}`}>
        {changes.map((change) => <li key={change}>{change}</li>)}
      </ul>
      {results && (
        <ul className={`t-small ${styles.findings}`}>
          {results.map(([metric, change, worse]) => (
            <li key={metric}>{metric} <span className={worse ? styles.fail : undefined}>{change}</span>.</li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** stats: [value, text]. `worse` marks a group of declines. */
function Outcomes({ label, stats, worse }) {
  return (
    <div className={styles.card}>
      <h3 className="t-label">{label}</h3>
      <dl className={styles.outcomes}>
        {stats.map(([value, text]) => (
          <div key={text}>
            <dt className="t-small">{text}</dt>
            <dd className={`t-result ${worse ? styles.fail : "data-gradient-text"}`}>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** The journey from the overview diagram, split by what each homeowner came for. */
function IntentMap() {
  return (
    <div className={styles.intent}>
      <p className={styles.intentStep}>Paid search landing page</p>
      <div className={styles.intentPaths}>
        <div className={styles.card}>
          <h3 className="t-card">Ready to hire</h3>
          <p className="t-small">Homeowners with a clear project in mind who wanted to connect with a professional quickly.</p>
        </div>
        <div className={styles.card}>
          <h3 className="t-card">Still researching</h3>
          <p className="t-small">Homeowners exploring costs, comparing options, and trying to understand what their project might involve.</p>
        </div>
      </div>
      <p className={styles.intentStep}>Service request</p>
    </div>
  );
}

function Concept({ label, heading, text, children }) {
  return (
    <Stack>
      <p className="t-label">{label}</p>
      <h3 className="t-card">{heading}</h3>
      <p className="t-small">{text}</p>
      {children}
    </Stack>
  );
}

export default function AngiSem() {
  return (
    <>
      <StorySection id="overview" label="01. Overview" heading="The original brief">
        <Stack>
          <Body>
            Angi’s paid search landing page was the first brand touchpoint for millions of homeowners every year. Following a shift in consumer behavior, conversion dropped from 13% to 9% and the bounce rate climbed to 77%, representing an estimated $2.16 million in lost monthly revenue.
          </Body>
          <Body>
            The existing experience was simple: a headline, a ZIP code field, and a button to connect with a professional. It worked for homeowners who were ready to move forward, but offered very little to those who weren’t.
          </Body>
          <Body>
            Our initial goal was to improve engagement and conversion through a series of design experiments.
          </Body>
        </Stack>

        <Note label="My role">
          I led design alongside another designer, a product manager, a user researcher, and an engineering team. My role spanned research synthesis, identifying opportunities, developing hypotheses, designing experiments, and rethinking the landing page experience.
        </Note>

        <Grid>
          <ZoomFigure
            src="/images/work/SEM-overview.png"
            alt="User journey from paid search to landing page to service request path, with a 77% bounce rate"
            width={2018}
            height={701}
            ratio="16 / 10"
            fit="contain"
            caption="Top-of-funnel user journey"
          />
          <ZoomFigure
            src="/images/work/SEM-visual.png"
            alt="The original landing page: a headline, a ZIP code field and a button"
            width={3489}
            height={2103}
            ratio="16 / 10"
            caption="Original landing page"
          />
        </Grid>
      </StorySection>

      <StorySection id="assumptions" label="02. Challenging our assumptions" heading="Improving the interface wasn’t enough.">
        <Stack>
          <Body>
            With pressure to improve performance quickly, we began by testing elements that had historically performed well elsewhere on Angi.
          </Body>
          <Body>
            Our hypothesis was that adding trust builders, communicating value more clearly, and making the experience more visually engaging would encourage users to continue into the funnel.
          </Body>
          <Body>
            We set an initial target of reducing bounce rate by 15%, while monitoring service request conversion and continuation rates.
          </Body>
        </Stack>

        <Grid min={210}>
          <Version
            image={{
              src: "/images/work/SEM-visual.png",
              alt: "Control on a phone: a headline, a ZIP code field and a Next button",
              width: 3489,
              height: 2103,
              crop: [2725, 140, 590, 1276],
            }}
            label="Control"
            heading="Original page"
            changes={["Headline", "ZIP code field", "Button"]}
          />
          <Version
            image={{
              src: "/images/work/Variant-B-1.png",
              alt: "Variant B on a phone: a brand banner, a photo, a localized headline and numbered steps",
              width: 1920,
              height: 1080,
              crop: [1377, 108, 263, 566],
            }}
            label="Variant B"
            heading="Value propositions and trust builders"
            changes={["Brand context", "Relevant imagery", "Localized headline with keywords", "Value props and process steps", "Reviews"]}
            results={[
              ["Bounce rate", "increased by 16.8%", true],
              ["Service request submissions", "decreased by 2.7%", true],
              ["Service request conversion", "decreased by 2.8%", true],
            ]}
          />
          <Version
            image={{
              src: "/images/work/Variant-C-1.png",
              alt: "Variant C on a phone: a brand banner, a photo and a localized headline only",
              width: 1920,
              height: 1080,
              crop: [1354, 108, 262, 564],
            }}
            label="Variant C"
            heading="Simplified hero"
            changes={["Brand context", "Relevant imagery", "Localized headline with keywords"]}
            results={[
              ["Bounce rate", "remained flat"],
              ["Service request submissions", "decreased by 0.9%", true],
              ["Service request conversion", "remained flat"],
            ]}
          />
        </Grid>

        <Body>
          Neither variant improved overall performance. We had assumed that design patterns that worked elsewhere on Angi would work in this context, and the results challenged that assumption.
        </Body>

        <Note card label="What we learned">
          Before running more experiments, we needed to better understand why people were arriving on the page and what they were looking for.
        </Note>
      </StorySection>

      <StorySection id="deeper-problem" label="03. Discovering a deeper problem" heading="Not everyone was ready to hire a pro.">
        <Body>
          We commissioned a dedicated research study with 50 participants, testing four paid search ads and five landing page designs.
        </Body>

        <ZoomFigure
          src="/images/work/SEMresearch.png"
          alt="SEM Ads &amp; Landing Page Study: 4 ad variants and 5 landing page designs"
          width={5760}
          height={3240}
        />

        <Stack>
          <Body>
            The research revealed that many homeowners wanted more information before committing to a service request. We also learned that recognizable branding, relevant project imagery, and evidence of Angi’s credibility helped build trust.
          </Body>
          <Body>
            We used these findings to run another round of more focused experiments.
          </Body>
        </Stack>

        <Grid>
          <ZoomFigure
            src="/images/work/Postresearch-1.png"
            alt="Headline copy test"
            width={1920}
            height={1080}
            caption="Headline copy"
          />
          <ZoomFigure
            src="/images/work/Postresearch-2.png"
            alt="Keyword copy test"
            width={1920}
            height={1080}
            caption="Keyword copy"
          />
          <ZoomFigure
            src="/images/work/Postresearch-3.png"
            alt="Hero card test"
            width={1920}
            height={1080}
            caption="Hero card"
          />
          <ZoomFigure
            src="/images/work/Postresearch-4.png"
            alt="Hero value propositions test"
            width={1920}
            height={1080}
            caption="Hero value propositions"
          />
        </Grid>

        <Stack>
          <Body>None significantly improved our key metrics.</Body>
          <Body>
            At this point, we started questioning whether the issue was the interface itself or the underlying experience.
          </Body>
        </Stack>

        <Insight label="The key insight" details={<IntentMap />}>
          The landing page was serving two different types of homeowners:
        </Insight>

        <Stack>
          <Body>
            The page gave both audiences the same path forward. For people who weren’t ready to hire, submitting a service request felt like too much of a commitment.
          </Body>
          <Body>This changed how we approached the problem.</Body>
        </Stack>
      </StorySection>

      <StorySection id="rethinking" label="04. Rethinking the experience" heading="Designing for different stages of decision-making.">
        <Stack>
          <Body>
            Rather than continuing to optimize individual elements, we explored how the landing page could help homeowners prepare for a project while still supporting those ready to hire.
          </Body>
          <Body>
            We also introduced 42-day conversion as a success metric, recognizing that homeowners in the research phase might need more time before requesting a professional.
          </Body>
          <Body>
            Working with product leadership and the content team, we developed two possible experience models. I turned these concepts into wireframes and presented them to stakeholders.
          </Body>
        </Stack>

        <Grid>
          <Concept
            label="Concept A"
            heading="Self-directed exploration"
            text="A hub-and-spoke experience where homeowners could choose which project-related information was most relevant to them."
          >
            <ZoomFigure
              src="/images/work/Newconcept-1.png"
              alt="Self-directed concept, named Fishing: content map"
              width={3840}
              height={2160}
              caption="Content map"
            />
            <ZoomFigure
              src="/images/work/Newconcept-2.png"
              alt="Self-directed concept, named Fishing: wireframes"
              width={3840}
              height={2160}
              caption="Wireframes"
            />
          </Concept>
          <Concept
            label="Concept B"
            heading="Guided preparation"
            text="A step-by-step experience that helped homeowners understand the stages of a project before connecting with a professional."
          >
            <ZoomFigure
              src="/images/work/Newconcept-3.png"
              alt="Guided concept, named Step by Step: content map"
              width={3840}
              height={2160}
              caption="Content map"
            />
            <ZoomFigure
              src="/images/work/Newconcept-4.png"
              alt="Guided concept, named Step by Step: wireframes"
              width={3840}
              height={2160}
              caption="Wireframes"
            />
          </Concept>
        </Grid>

        <Stack>
          <h3 className="t-card">The final direction</h3>
          <Body>
            We moved forward with the guided approach, creating a more structured experience that gave homeowners relevant information while keeping the option to connect with a professional accessible.
          </Body>
        </Stack>

        <ZoomFigure
          src="/images/work/KELPpagefinal.png"
          alt="Final Angi landing page design on desktop and mobile"
          width={1521}
          height={1034}
        />

        <TallImage
          src="/images/work/SEMfullpage-final-light.webp"
          alt="Full page design of the guided approach, desktop and mobile"
          width={1920}
          height={7420}
        />
      </StorySection>

      <StorySection id="results" label="05. Results and trade-offs" heading="Engagement improved. Conversion didn’t.">
        <Stack>
          <Body>
            The redesigned experience changed how homeowners interacted with the page, generating more engagement and encouraging them to explore project-related content.
          </Body>
          <Body>However, that engagement didn’t translate into higher conversion.</Body>
        </Stack>

        <figure className={styles.figure}>
          <div className={styles.comparison}>
            <Crop
              src="/images/work/summary-1.png"
              alt="The redesigned page, labeled Test, beside the original page, labeled Control, on two phones"
              width={5760}
              height={3240}
              crop={[232, 1024, 2180, 2060]}
            />
          </div>
          <figcaption>Redesigned experience (test) and original page (control)</figcaption>
        </figure>

        <Grid>
          <Outcomes
            label="Engagement"
            stats={[
              ["26.9%", "reduction in bounce rate"],
              ["62.6%", "click-through rate on content modules"],
              ["45.81%", "scroll rate"],
              ["2.28-minute", "average time on page"],
            ]}
          />
          <Outcomes
            label="Conversion"
            worse
            stats={[
              ["33.51%", "decrease in service request conversion rate"],
              ["34.5%", "decrease in 42-day conversion rate"],
            ]}
          />
        </Grid>

        <Stack>
          <Body>
            Of the users who engaged with the experience, 30.6% entered the service request flow directly. However, 54.1% of users who scrolled to project costs subsequently exited the page.
          </Body>
          <Body>
            These behaviors were consistent with what we’d learned through research: many homeowners were still gathering information rather than looking to hire a professional.
          </Body>
          <Body>
            Even with a longer conversion window, our hypothesis didn’t hold up. More engagement wasn’t necessarily translating into more business value.
          </Body>
          <Body>
            We had created an experience that people were engaging with, but it wasn’t meeting our original business objective.
          </Body>
        </Stack>
      </StorySection>

      <StorySection id="new-direction" label="06. A new product direction" heading="The right experience for a different context.">
        <Stack>
          <Body>
            The biggest outcome of this project wasn’t a winning landing page variant. It was a better understanding of how homeowners make decisions at different stages of their journey.
          </Body>
          <Body>
            Rather than continuing to optimize an experience that wasn’t meeting its conversion goals, we applied what we’d learned to a different product context: helping homeowners navigate larger, more complex projects where research and preparation are a bigger part of the decision-making process.
          </Body>
          <Body>
            The work helped inform a standalone experience for higher-consideration home improvement categories, including roofing, HVAC, and major renovations.
          </Body>
          <Body>
            It reinforced the importance of understanding not just what users need, but when they need it.
          </Body>
        </Stack>

        <ZoomFigure
          src="/images/work/RoofingDesktop.png"
          alt="The guided landing page design for roofing, on desktop"
          width={4320}
          height={2742}
          caption="The guided design for roofing. Its step-by-step preparation helped inform the standalone experience."
        />
      </StorySection>

      <StorySection id="reflection" label="07. Reflection" heading="Looking back">
        <Reflection
          differently={[
            "I’d invest in SEM-specific user research before beginning interface experiments. We spent several early test cycles optimizing individual elements before fully understanding the motivations of the people arriving on the page.",
            "I’d also establish a clearer understanding of user intent and business success metrics at the start, particularly when designing for audiences at different stages of decision-making.",
          ]}
          protect={[
            "Our willingness to step back and question the original brief when the results didn’t support our assumptions.",
            "It would have been easier to continue refining the landing page, but the more valuable outcome came from recognizing that we might be solving the wrong problem in the wrong context.",
            "This project reinforced something I still believe today: good product design isn’t just about making an existing experience work better. Sometimes it’s about figuring out whether that experience should exist in a different form altogether.",
          ]}
        />
      </StorySection>
    </>
  );
}

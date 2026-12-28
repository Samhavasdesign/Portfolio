import { Body, Grid, Insight, LinkButtons, Stack, StorySection } from "./CaseStudyParts";
import {
  CatCollection, Considerations, Decisions, ExistingHabits, Journey, NextSteps, Process, ProgressComparison, Requirements, Scope,
} from "./PurrsistGraphics";
import VideoFigure from "./VideoFigure";
import ZoomFigure from "./ZoomFigure";
import styles from "./caseStudy.module.css";
import lab from "./labProject.module.css";

const APP = "https://www.purrsist.co/";
const PRD = "https://docs.google.com/document/d/1sk3av70mDnN4_KgYD-Of076cHgjLXolPvw3seiVWEls/edit?tab=t.0";
const DESIGN_SYSTEM = "https://claude.ai/artifact/GWh6nggGgjKsN4Hw6LJBEi";
const STORYBOOK = "https://www.purrsist.co/storybook/index.html?path=/story/archive-archivescreen--partial-day";

export default function Purrsist() {
  return (
    <>
      <StorySection id="opportunity" label="The opportunity" heading="I could capture a thought. Keeping track of it was harder.">
        <Stack>
          <Body>
            When I started freelancing, I had more flexibility in my day but considerably less structure. I found myself relying on running Notes lists, scattered AI conversations, and messages to myself to keep track of everything.
          </Body>
          <Body>
            The problem wasn’t finding somewhere to write things down. It was turning those thoughts into something actionable.
          </Body>
        </Stack>

        <div className={styles.group}>
          <h3 className="t-card">Where my thoughts ended up</h3>
          <ExistingHabits />
        </div>

        <Insight note="I wanted to preserve that ease of capture while letting the product handle the organization afterward.">
          These habits worked because they asked so little of me.
        </Insight>
      </StorySection>

      <StorySection id="strategy" label="Product strategy" heading="Less managing, more doing.">
        <Body>
          I wanted Purrsist to feel as easy as texting yourself, with just enough structure to make everyday life more manageable.
        </Body>

        <div className={styles.group}>
          <h3 className="t-card">Core product requirements</h3>
          <Requirements />
          <LinkButtons links={[["Read the full PRD", PRD]]} />
        </div>

        <div className={styles.group}>
          <Stack>
            <h3 className="t-card">What made the first version</h3>
            <Body>
              I set fitness tracking, mood tracking, and advanced analytics aside until the core experience could be validated.
            </Body>
          </Stack>
          <Scope />
        </div>
      </StorySection>

      <StorySection id="experience" label="The experience" heading="From scattered thoughts to a realistic daily plan.">
        <div className={lab.demo}>
          <figure className={styles.figure}>
            <VideoFigure
              src="/images/lab/purrsist-capture.mp4"
              label="Screen recording: “Renew my passport before the end of January” is typed into Purrsist, scheduled for Sunday, January 31, listed under Upcoming, then promoted to today as a Should-Do"
            />
            <figcaption>Recorded in the live app, with example tasks.</figcaption>
          </figure>
          <Journey />
        </div>

        <div className={styles.group}>
          <Stack>
            <h3 className="t-card">Today and the Backlog</h3>
            <Body>
              Everything that doesn’t belong on today lives in the Backlog until you promote it.
            </Body>
          </Stack>
          <div className={lab.screens}>
            <ZoomFigure
              src="/images/lab/purrsist-today.png"
              alt="The Today screen, with tasks grouped as Must-Dos, Should-Dos and Quick Wins"
              width={1280}
              height={1884}
              caption="Today: only what you’ve chosen to focus on."
            />
            <div>
              <ZoomFigure
                src="/images/lab/purrsist-phone-backlog.png"
                alt="The Backlog on a phone, with dated items under Upcoming and buttons to promote or archive each one"
                width={1400}
                height={1240}
                caption="Backlog: dated items first, the rest saved for later."
              />
              <ZoomFigure
                src="/images/lab/purrsist-phone-habits.png"
                alt="The Today screen on a phone, scrolled down to the habit checklist, the daily reminder and a link to past days"
                width={1280}
                height={1520}
                caption="Habits and reminders sit below the plan."
              />
            </div>
          </div>
        </div>

        <div className={styles.group}>
          <h3 className="t-card">Three considerations shaped the interaction</h3>
          <Considerations />
        </div>
      </StorySection>

      <StorySection id="behavior" label="Behavioral design" heading="Progress shouldn’t disappear when life gets in the way.">
        <Stack>
          <Body>
            Purrsist originally started as a concept called Hot Streak. As I developed the product, I realized that traditional streak-based rewards worked against the kind of experience I wanted to create. Missing a day shouldn’t feel like failing.
          </Body>
          <Body>
            I replaced that concept with a collection of virtual rescue cats. Instead of resetting someone’s progress when they miss a day, the collection grows over time as they continue to show up.
          </Body>
        </Stack>

        <ProgressComparison />
        <CatCollection />

        <Body>The goal is to make returning to the product feel rewarding, rather than obligatory.</Body>
      </StorySection>

      <StorySection id="production" label="From idea to production" heading="Designing and building the same product.">
        <Stack>
          <Body>
            I took Purrsist from an initial product concept and requirements document through a working prototype, reusable design system, backend infrastructure, and publicly accessible web application.
          </Body>
          <Body>
            Using AI-assisted development allowed me to design and refine interactions directly in a functioning product, rather than stopping at static design files.
          </Body>
        </Stack>

        <Process />

        <div className={styles.group}>
          <h3 className="t-card">Why I built it this way</h3>
          <Decisions />
        </div>

        <div className={styles.group}>
          <Stack>
            <h3 className="t-card">A design system built into the code</h3>
            <Body>
              These are the components running in the product, not a static library. Storybook renders each one with the app’s own design tokens.
            </Body>
          </Stack>
          <Grid>
            <ZoomFigure
              src="/images/lab/purrsist-design-system.png"
              alt="Overview page of the Purrsist design system documentation"
              width={1203}
              height={752}
              ratio="8 / 5"
              position="top"
              caption="Design system documentation."
            />
            <ZoomFigure
              src="/images/lab/purrsist-storybook.png"
              alt="The Backlog screen in Purrsist’s Storybook, beside the list of components"
              width={1920}
              height={1280}
              ratio="8 / 5"
              position="top"
              caption="Working components in Storybook."
            />
          </Grid>
          <LinkButtons links={[["Explore the design system", DESIGN_SYSTEM], ["Explore Storybook", STORYBOOK]]} />
        </div>
      </StorySection>

      <StorySection id="next" label="What’s next" heading="Validating the core before expanding it.">
        <Body>
          Purrsist is live, and I’m using it in my own workflow. My next focus is completing the retention features and testing whether the core experience works for people with different routines.
        </Body>
        <NextSteps />
        <div className={styles.group}>
          <h3 className="t-card">Explore Purrsist</h3>
          <LinkButtons links={[["Live product", APP], ["Product requirements", PRD], ["Design system", DESIGN_SYSTEM], ["Storybook", STORYBOOK]]} />
        </div>
      </StorySection>
    </>
  );
}

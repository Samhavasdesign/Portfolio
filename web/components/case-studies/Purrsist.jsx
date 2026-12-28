import { Body, Grid, Insight, LinkButtons, Stack, StorySection } from "./CaseStudyParts";
import {
  AiApproach, CatCollection, Considerations, Decisions, Evolution, ExistingHabits, Journey, NextSteps, Process, ProgressComparison, Requirements, Scope,
} from "./PurrsistGraphics";
import PurrsistDesignSystem from "./PurrsistDesignSystem";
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
        <Stack>
          <Body>
            Most productivity tools ask you to maintain a system. I wanted to build something that reduces the amount of organizing you’re responsible for in the first place.
          </Body>
          <Body>
            Purrsist should feel as easy as texting yourself, with just enough structure to make everyday life more manageable.
          </Body>
        </Stack>

        <div className={styles.group}>
          <h3 className="t-card">Core product requirements</h3>
          <Requirements />
          <LinkButtons links={[["Read the full PRD", PRD]]} />
        </div>

        <div className={styles.group}>
          <h3 className="t-card">How the product evolved</h3>
          <Evolution />
        </div>

        <div className={styles.group}>
          <h3 className="t-card">What made the first version</h3>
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
          <Stack>
            <h3 className="t-card">Not everything needs AI</h3>
            <Body>
              I wanted AI to reduce friction without introducing unnecessary complexity. Predictable tasks are handled by conventional logic, while AI interprets more ambiguous inputs. The experience remains simple, even when the underlying technology isn’t.
            </Body>
          </Stack>
          <AiApproach />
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
            <h3 className="t-card">A design system that lives in the product</h3>
            <Body>
              Rather than maintaining a separate static design library, I built reusable components around a shared set of design tokens. The same components power the live application and its Storybook, keeping design documentation and implementation aligned as the product evolves.
            </Body>
          </Stack>
          <PurrsistDesignSystem />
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

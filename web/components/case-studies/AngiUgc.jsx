import { Body, Grid, Note, Stack, StorySection } from "./CaseStudyParts";
import { ContentLoop, SharedValue } from "./UgcGraphics";
import styles from "./ugcGraphics.module.css";

/**
 * Holds a picture's place, in its final shape, until the screenshot is ready.
 * Strategy cards get detail crops; the feature sections get full interfaces. Never the same picture twice.
 */
function Shot({ name = "Screenshot", ratio, className = "" }) {
  return (
    <div className={`${styles.shot} ${className}`} style={{ "--ratio": ratio }}>
      <p className="t-small">{name} coming soon</p>
    </div>
  );
}

const APPROACHES = [
  ["Ask a Pro", "Help me understand."],
  ["Project Stories", "Help me know what to expect."],
  ["Pro Galleries", "Help me visualize the possibilities."],
];

export default function AngiUgc() {
  return (
    <>
      <StorySection id="challenge" label="The challenge" heading="Organic acquisition was under pressure.">
        <Stack>
          <Body>
            Organic search had historically been an important acquisition channel for Angi. As Google’s search algorithms evolved, traffic to our content pages declined significantly, creating a need to rethink both how these pages performed in search and the value they provided to homeowners.
          </Body>
          <Body>
            Working alongside product and SEO, we explored how we could strengthen our content with more firsthand experience and professional expertise, supporting Google’s E-E-A-T framework while making the homeowner experience more useful.
          </Body>
          <Body>
            The opportunity was to leverage something Angi already had: a marketplace full of experienced professionals, real homeowner stories, reviews, and project photography.
          </Body>
        </Stack>

        <Note label="My role">
          As the design lead on the Growth team, I led the homeowner experience across the initiative, working closely with product, engineering, SEO specialists, and the professional experience team.
        </Note>
      </StorySection>

      <StorySection id="opportunity" label="The opportunity" heading="Trust was already one of our biggest assets." aside={<SharedValue />}>
        <Stack>
          <Body>
            One thing we consistently saw at Angi was the importance of reviews and professional credibility in helping homeowners decide who to hire. Home improvement projects can be expensive and unfamiliar, and people want reassurance from others who’ve been through the same experience.
          </Body>
          <Body>
            We had also seen encouraging signals from similar user-generated content initiatives at Instapro Group.
          </Body>
          <Body>
            Our hypothesis was that bringing more authentic, firsthand content into our informational pages could give homeowners a better reason to engage while supporting our organic search objectives.
          </Body>
        </Stack>
      </StorySection>

      <StorySection id="strategy" label="The strategy" heading="Three ways to bring authenticity into the homeowner journey.">
        <Stack>
          <Body>
            Rather than relying solely on editorial content, we explored three ways to bring real experiences and professional knowledge into Angi’s service pages, articles, and cost guides.
          </Body>
          <Body>Each addressed a different need in the homeowner’s decision-making process.</Body>
        </Stack>

        <Grid min={210}>
          {APPROACHES.map(([name, need]) => (
            <div key={name} className={styles.preview}>
              <Shot ratio="4 / 3" />
              <h3 className="t-card">{name}</h3>
              <p className="t-small">{need}</p>
            </div>
          ))}
        </Grid>
      </StorySection>

      <StorySection id="ask-a-pro" label="Ask a Pro" heading="Connecting homeowners with real expertise.">
        <Stack>
          <Body>
            Homeowners often have very specific questions that a general article can’t answer. Ask a Pro gave them a way to submit those questions and receive answers from professionals with relevant experience.
          </Body>
          <Body>
            I wanted the experience to feel approachable and trustworthy, more like getting advice from someone who knows what they’re talking about than browsing an online forum.
          </Body>
        </Stack>

        <div className={styles.devices}>
          <Shot name="Ask a Pro on desktop" ratio="16 / 10" />
          <Shot name="Ask a Pro on mobile" ratio="9 / 19" />
        </div>

        <Stack>
          <h3 className="t-card">Creating an ongoing content loop</h3>
          <Body>
            When a homeowner submitted a question, professionals with relevant expertise were invited to respond through email or an in-app notification. Those answers could then be surfaced on relevant content pages, providing value beyond the person who originally asked the question.
          </Body>
          <Body>
            I partnered with the professional experience team to connect both sides of this experience.
          </Body>
        </Stack>

        <ContentLoop />

        <Body>
          The goal was to create content that became more valuable as more people participated, rather than relying entirely on Angi to produce new editorial content.
        </Body>
      </StorySection>

      <StorySection
        id="project-stories"
        label="Project Stories"
        heading="Showing the experience behind the review."
        aside={<Shot name="Project Stories" ratio="1 / 1" className={styles.beside} />}
      >
        <Stack>
          <Body>
            A star rating tells you whether someone was happy with a contractor, but it doesn’t necessarily tell you what the project was like.
          </Body>
          <Body>
            Project Stories brought together homeowner reviews and professional project photography to give people more context around real home improvement experiences.
          </Body>
          <Body>
            By presenting this content as a story, we wanted to help homeowners better understand what to expect from their own projects.
          </Body>
        </Stack>
      </StorySection>

      <StorySection id="pro-galleries" label="Pro Galleries" heading="Helping homeowners visualize what’s possible.">
        <Body>
          Angi had a wealth of real project photography that could provide value beyond individual professional profiles.
        </Body>

        <Shot name="Pro Galleries" ratio="16 / 9" />

        <Stack>
          <Body>
            Pro Galleries brought that photography into relevant content pages, giving homeowners a way to explore completed projects, find inspiration, and see examples of professional craftsmanship.
          </Body>
          <Body>
            It also gave professionals another opportunity to showcase their work earlier in the homeowner journey.
          </Body>
        </Stack>
      </StorySection>

      <StorySection id="impact" label="Experimentation & impact" heading="Testing the hypothesis.">
        <Body>
          We introduced different user-generated content components across existing content pages to understand whether homeowners would engage with them and whether they could support our broader SEO objectives.
        </Body>

        <div className="glow-group">
          <div className={styles.impact}>
            <div>
              <p className="t-label">Ask a Pro Q&A</p>
              <p className={`t-result data-gradient-text ${styles.big}`}>63%</p>
              <p className="t-subhead">increase in engagement</p>
            </div>
            <div className={styles.findings}>
              <Note label="Search">
                Ask a Pro also improved SEO stability compared with the control.
              </Note>
              <Note label="Across the UGC initiative">
                Bounce rates came down across article and cost guide pages.
              </Note>
            </div>
          </div>
        </div>

        <Body>
          These were encouraging signals that authentic, firsthand content could give homeowners a better reason to engage while supporting organic acquisition.
        </Body>
      </StorySection>

      <StorySection id="reflection" label="Reflection" heading="Good SEO should also mean a better user experience.">
        <Stack>
          <Body>
            This project reinforced how closely acquisition strategy and product design can be connected. The goal wasn’t simply to add more content to a page. It was to give homeowners better information, bring professional expertise into the experience, and make Angi a more useful resource throughout the home improvement journey.
          </Body>
          <Body>
            Looking back, I would have established a more unified content strategy earlier in the process, creating shared patterns across the three experiences rather than developing them in parallel.
          </Body>
        </Stack>
      </StorySection>
    </>
  );
}

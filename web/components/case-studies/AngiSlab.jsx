import { Body, Grid, Insight, Note, Reflection, Stack, StorySection, TallImage } from "./CaseStudyParts";
import ZoomFigure from "./ZoomFigure";

export default function AngiSlab() {
  return (
    <>
      <StorySection
        id="overview"
        label="Overview"
        lede="Behind those numbers was a rebuild of Angi’s marketing infrastructure: unifying Angi (consumer-facing and pro-facing) and HomeAdvisor onto a scalable component system, and enabling growth teams to launch experiments without engineering support."
      >
        <Grid min={300}>
          <Note label="The context">
            {[
              "The existing system had fractured across brands, teams, and tooling. Pages were rebuilt from scratch repeatedly, components lacked consistency, and even small growth experiments required engineering support.",
              "Two distinct brand expressions — Angi (consumer-facing and pro-facing) and HomeAdvisor — needed to run on the same underlying component architecture, each with its own visual language but sharing the same structural foundation. Instapro Group, Angi’s family of European brands, was later brought onto the system.",
            ]}
          </Note>
          <Note label="My role">
            I led product design for the migration from a legacy page builder to SLAB, defining the component system, responsive behavior, and authoring experience used across Angi and HomeAdvisor.
          </Note>
        </Grid>

        <ZoomFigure
          src="/images/work/Overall-project-flow.png"
          alt="Roadmap: design system audit, design tokens, component builds, CMS builds, new page layouts"
          width={9084}
          height={1896}
          label="Project roadmap"
        />
      </StorySection>

      <StorySection id="audit" label="The work · Audit" heading="Audit first, build second.">
        <Body>
          I started with a full component library audit across Angi and HomeAdvisor — cataloging what existed in SLAB, what was inconsistent, and what was missing entirely. Rather than designing new components speculatively, the audit drove the roadmap: fix what could be fixed, build what was genuinely absent, deprecate what was redundant. The rule was simple: standardize what already worked, rebuild only what was broken, and avoid creating net-new components unless they solved a recurring need.
        </Body>

        <ZoomFigure
          src="/images/work/Hero-Audit-light.webp"
          alt="Audit of hero components"
          width={3840}
          height={1646}
          caption="Hero components"
        />

        <Grid>
          <ZoomFigure
            src="/images/work/Buttons.png"
            alt="Audit of button components"
            width={11520}
            height={5892}
            ratio="16 / 10"
            fit="contain"
            caption="Buttons"
          />
          <ZoomFigure
            src="/images/work/PRO-CARD-AUDIT-light.webp"
            alt="Audit of pro cards"
            width={3840}
            height={2248}
            ratio="16 / 10"
            fit="contain"
            caption="Pro cards"
          />
        </Grid>

        <Insight>
          The inconsistent UI was a symptom of inconsistent operations. Designers, engineers, and marketers were all solving the same problems differently, with no shared language between them. Every new page effectively started from zero.
        </Insight>
      </StorySection>

      <StorySection
        id="tokens"
        label="The work · Tokens"
        heading="Designing the system beneath the UI."
      >
        <Body>
          The goal was a single token layer that both brands — Angi and HomeAdvisor — could run on. Each brand had its own visual language, but semantic tokens meant brand-specific values lived in one place rather than being hardcoded into every component. Swap the token set, the brand changes. The components stay the same. When Instapro Group joined later, this architecture made it straightforward to support its European brands without rebuilding from scratch.
        </Body>

        <Grid>
          <ZoomFigure
            src="/images/work/Brand-tokens-1-light.webp"
            alt="Token layer for Angi consumer, Angi pro and HomeAdvisor"
            width={3840}
            height={4274}
            ratio="1 / 1"
            position="top"
            caption="One token layer for Angi consumer, Angi pro and HomeAdvisor"
          />
          <ZoomFigure
            src="/images/work/Brand-tokens-2-light.webp"
            alt="Code output before and after the token layer"
            width={3840}
            height={4643}
            ratio="1 / 1"
            position="top"
            caption="Dev output, before and after"
          />
        </Grid>
      </StorySection>

      <StorySection id="specs" label="The work · Specs" heading="Speccing for scale.">
        <Body>
          At this scale, ambiguity became operational debt. A spacing inconsistency in one component could silently propagate across hundreds of pages. Beyond the token layer, every component shipped with detailed spec documentation — spacing, typography, color, and interactive states called out explicitly. With multiple brands building on the same system, every handoff had to be precise.
        </Body>

        <Grid>
          <ZoomFigure
            src="/images/work/Page-spec.png"
            alt="Page level spec"
            width={7050}
            height={5469}
            ratio="1 / 1"
            fit="contain"
            caption="Page level spec"
          />
          <ZoomFigure
            src="/images/work/Component-spec.png"
            alt="Component level spec"
            width={7050}
            height={7497}
            ratio="1 / 1"
            fit="contain"
            caption="Component level spec"
          />
        </Grid>
      </StorySection>

      <StorySection id="cms" label="The work · CMS" heading="Designing for operational scale.">
        <Stack>
          <Body>
            The goal was operational autonomy. Every component was built into the CMS with configurable props — content, layout, visibility, and brand expression all controllable by marketers directly. No design review. No engineering ticket. A marketer could turn a section on, swap the headline, change the layout variant, and publish — without touching code or filing a request.
          </Body>
          <Body>
            That was the goal from the start: make the system so well-specced and constrained that the right decision was always the easiest one to make.
          </Body>
        </Stack>

        <ZoomFigure
          src="/images/work/Contentful-light.webp"
          alt="Component settings in Contentful"
          width={3000}
          height={2076}
          caption="The SLAB builder in Contentful"
        />

        <Stack>
          <h3 className="t-card">Sample projects built with the new components</h3>
          <TallImage
            src="/images/work/SLAB-final-light.webp"
            alt="Full page built with the new components, desktop and mobile"
            width={1920}
            height={8022}
          />
        </Stack>
      </StorySection>

      <StorySection
        id="outcome"
        label="Outcome"
        heading="Conversion up 37%, funnel entry up 36%, bounce rate down 17.5%."
      >
        <Stack>
          <Body>
            Those gains came from key SEO landing pages, some of Angi’s highest-traffic, after they moved to the new system. The migration also changed how quickly teams could ship, test, and iterate.
          </Body>
          <Body>
            The 20% saved on handoff time was reinvested into faster experimentation cycles and higher shipping velocity across growth teams.
          </Body>
        </Stack>
      </StorySection>

      <StorySection id="reflection" label="Reflection" heading="Looking back.">
        <Reflection
          differently="We built a flexible system quickly because the organization needed speed. In hindsight, I would have pushed for token standardization earlier — some inconsistencies became harder to unwind once multiple teams were building independently inside the system. The tradeoff was worth it, but it reinforced how important governance becomes once a design system reaches operational scale."
        />
      </StorySection>
    </>
  );
}

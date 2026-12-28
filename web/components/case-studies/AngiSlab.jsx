import { Body, Grid, Insight, Metrics, Note, Stack, StorySection, TallImage } from "./CaseStudyParts";
import { ConfiguredHero, WorkflowShift } from "./AngiSlabGraphics";
import ZoomFigure from "./ZoomFigure";
import callout from "./ugcGraphics.module.css"; // the large result, as on the UGC page

export default function AngiSlab() {
  return (
    <>
      <StorySection id="challenge" label="The challenge" heading="Our design infrastructure wasn’t keeping up with the business.">
        <Stack>
          <Body>
            Angi’s Growth team worked across multiple brands, high-traffic acquisition pages, and a continuous pipeline of experiments.
          </Body>
          <Body>
            Over time, components and patterns had become fragmented across teams. Similar pages were being built repeatedly, inconsistencies were accumulating, and even relatively small updates often required design and engineering support.
          </Body>
          <Body>
            The challenge wasn’t simply to make the interfaces more consistent. It was to create a foundation that allowed the organization to move faster without compromising the quality of the experience.
          </Body>
        </Stack>

        <Note label="My role">
          I led product design for the migration from our legacy page builder to SLAB, working across component architecture, responsive design, design tokens, specifications, and the CMS authoring experience.
        </Note>

        <WorkflowShift />
      </StorySection>

      <StorySection id="strategy" label="The strategy" heading="Build once, adapt across brands.">
        <Stack>
          <Body>
            We needed a component system that could support Angi’s consumer and professional experiences alongside HomeAdvisor, while respecting the different visual identities of each.
          </Body>
          <Body>
            Rather than maintaining separate component libraries for every brand expression, we wanted to establish a shared structural foundation that could adapt through tokens and configurable properties.
          </Body>
          <Body>
            This meant thinking beyond the individual interface and considering how designers, engineers, and marketers would actually use the system.
          </Body>
        </Stack>
      </StorySection>

      <StorySection id="audit" label="The audit" heading="Understanding what we already had.">
        <Stack>
          <Body>
            I started by auditing the existing component libraries across Angi and HomeAdvisor, identifying inconsistencies, redundant patterns, and gaps in functionality.
          </Body>
          <Body>
            Rather than designing an entirely new library from scratch, the audit helped us prioritize which components to standardize, which needed to be rebuilt, and where new components were genuinely necessary.
          </Body>
          <Body>
            The guiding principle was to build for recurring needs, not individual pages.
          </Body>
        </Stack>

        <ZoomFigure
          src="/images/work/Hero-Audit-light.webp"
          alt="Audit of five Angi hero components side by side"
          width={3840}
          height={1646}
          caption="Auditing existing hero patterns to identify opportunities for consolidation."
        />

        <Grid>
          <ZoomFigure
            src="/images/work/Buttons.png"
            alt="Audit of button sizes, colors and states for Angi consumer and Angi pro"
            width={11520}
            height={5892}
            ratio="16 / 10"
            fit="contain"
            caption="Identifying inconsistencies across brand component libraries."
          />
          <ZoomFigure
            src="/images/work/PRO-CARD-AUDIT-light.webp"
            alt="Audit of professional cards for Angi and HomeAdvisor at three widths"
            width={3840}
            height={2248}
            ratio="16 / 10"
            fit="contain"
            caption="Identifying opportunities to standardize recurring marketplace patterns across brands."
          />
        </Grid>

        <Insight>
          The inconsistent UI was a symptom of a larger operational problem. Different teams were repeatedly solving the same problems without a shared foundation.
        </Insight>
      </StorySection>

      <StorySection id="architecture" label="Cross-brand architecture" heading="One component system, multiple brand expressions.">
        <Stack>
          <Body>
            We established a semantic token layer that allowed shared components to adapt to different brand identities without requiring separate builds.
          </Body>
          <Body>
            Typography, color, and other brand-specific values could be managed centrally rather than hardcoded into individual components.
          </Body>
          <Body>
            This made the system more maintainable and easier to extend when additional brands from Instapro Group were introduced.
          </Body>
        </Stack>

        <ZoomFigure
          src="/images/work/Brand-tokens-2-light.webp"
          alt="The same mobile page in three brand expressions, with the developer output before and after tokens"
          width={3840}
          height={4643}
          ratio="183 / 100"
          position="50% 43.5%"
          caption="Adapting the same components to three brand expressions. Enlarge to see the developer output before and after."
        />

        <ZoomFigure
          src="/images/work/Brand-tokens-1-light.webp"
          alt="Brand color libraries feeding one token table with columns for Angi consumer, Angi pro and HomeAdvisor"
          width={3840}
          height={4274}
          ratio="12 / 5"
          position="50% 94.6%"
          caption="Mapping shared tokens to each brand’s own values, so components don’t need separate builds."
        />
      </StorySection>

      <StorySection id="scale" label="Designing for scale" heading="Making the right decisions easy to repeat.">
        <Stack>
          <Body>
            A reusable system is only useful if teams know how to use it correctly.
          </Body>
          <Body>
            I developed detailed component specifications covering layout, spacing, typography, responsive behavior, and interactive states. The goal was to reduce ambiguity during implementation and establish predictable patterns that could be reused across hundreds of pages.
          </Body>
          <Body>
            These specifications also helped create the constraints needed to make components configurable within our CMS.
          </Body>
        </Stack>

        <Grid>
          <ZoomFigure
            src="/images/work/Component-spec.png"
            alt="Component spec with spacing, text styles and layout at three widths"
            width={7050}
            height={7497}
            ratio="1 / 1"
            fit="contain"
            caption="Documenting layout, spacing, and typography to reduce ambiguity during implementation."
          />
          <ZoomFigure
            src="/images/work/Page-spec.png"
            alt="Page spec with text styles, colors and spacing between elements"
            width={7050}
            height={5469}
            ratio="1 / 1"
            fit="contain"
            caption="Showing how components fit together on a page, so patterns could be reused."
          />
        </Grid>
      </StorySection>

      <StorySection id="growth-team" label="Empowering the growth team" heading="From engineering requests to self-service publishing.">
        <Stack>
          <Body>
            The most consequential part of the initiative was bringing the component system into Contentful.
          </Body>
          <Body>
            Rather than requiring a new engineering ticket for every variation, marketers could configure existing components directly within the CMS, changing content, adjusting layout variants, and controlling visibility within established design constraints.
          </Body>
          <Body>
            This gave growth teams greater independence while maintaining a consistent experience across brands and pages.
          </Body>
        </Stack>

        <ConfiguredHero />

        <Stack>
          <h3 className="t-card">Putting the system to work</h3>
          <Body>
            The reusable components became the foundation for new acquisition experiences, including service pages and the Solution Center.
          </Body>
          <TallImage
            src="/images/work/SLAB-final-light.webp"
            alt="Solution Center page built with the system, desktop and mobile"
            width={1920}
            height={8022}
          />
        </Stack>
      </StorySection>

      <StorySection id="impact" label="The impact" heading="A faster way to build, publish, and experiment.">
        <Body>
          The biggest change was how teams could work. A shared foundation reduced engineering dependencies and gave growth teams more capacity to experiment.
        </Body>

        <div className="glow-group">
          <div className={callout.impact}>
            <div>
              <p className="t-label">Design to development</p>
              <p className={`t-result data-gradient-text ${callout.big}`}>20%</p>
              <p className="t-subhead">reduction in handoff time</p>
            </div>
            <div className={callout.findings}>
              <Body>Key SEO pages that migrated to the new system also saw improvements in performance:</Body>
              <Metrics
                rows={[
                  ["Increase in conversion", "37%"],
                  ["Increase in funnel entry", "36%"],
                  ["Decrease in bounce rate", "17.5%"],
                ]}
              />
            </div>
          </div>
        </div>

        <Body>
          Beyond the performance of individual pages, the project established a reusable foundation for future growth initiatives and additional brand experiences.
        </Body>
      </StorySection>

      <StorySection id="reflection" label="Reflection" heading="A design system is only as valuable as the problems it solves.">
        <Stack>
          <Body>
            This project reinforced that design systems aren’t just about visual consistency. They can fundamentally improve how teams work, collaborate, and make decisions.
          </Body>
          <Body>
            Looking back, I would have pushed for earlier token standardization and stronger governance as more teams began contributing to the system.
          </Body>
          <Body>
            The biggest takeaway for me was that a well-designed system should make the right decisions easier, whether the person using it is a designer, an engineer, or a marketer.
          </Body>
        </Stack>
      </StorySection>
    </>
  );
}

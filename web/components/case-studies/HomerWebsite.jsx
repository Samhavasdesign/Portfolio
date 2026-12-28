import Image from "next/image";
import { Body, Grid, Insight, LinkButtons, Note, Reflection, Stack, StorySection } from "./CaseStudyParts";
import PagePicker from "./PagePicker";
import ZoomFigure from "./ZoomFigure";
import styles from "./caseStudy.module.css";

const PAGES = [
  { name: "Homepage", src: "/images/work/homerwebsiteimage1.webp", width: 1115, height: 4544 },
  { name: "HOMER Method", src: "/images/work/homerwebsiteimage3.webp", width: 1115, height: 4641 },
  { name: "About", src: "/images/work/homerwebsiteimage4.webp", width: 1115, height: 4298 },
  { name: "Learn & Grow", src: "/images/work/homerwebsiteimage5.webp", width: 1115, height: 4791 },
  { name: "Ages 2–8", src: "/images/work/homerwebsiteimage6.webp", width: 1115, height: 4568 },
  { name: "Subjects", src: "/images/work/homerwebsiteimage7.webp", width: 1115, height: 3007 },
  { name: "Careers", src: "/images/work/homerwebsiteimage8.webp", width: 1115, height: 4096 },
];

export default function HomerWebsite() {
  return (
    <>
      <StorySection
        id="overview"
        label="Overview"
        lede="A full-scale redesign of HOMER’s marketing site and digital brand experience — aligning visual identity, product story, and conversion architecture into a single cohesive platform built to grow with the business."
      >
        <Grid min={300}>
          <Note label="The context">
            HOMER’s website was showing its age. The existing site didn’t reflect the current product offering, lacked a coherent brand narrative, and wasn’t built to support rapid content updates or A/B testing. As the company evolved — expanding from a reading app to a full early learning platform — the marketing site needed to catch up. It was a ground-up reimagination of how HOMER showed up for millions of families discovering the product for the first time.
          </Note>
          <Note label="My role">
            I worked as a product designer alongside a fellow designer, under a design director. HOMER’s Brand Creative team established the new visual direction — a fresh color palette, key brand elements, and illustration assets — and our job was to translate that direction into scalable, reusable product design components and a full site redesign. I partnered closely with the Head of Creative on visual language, and collaborated tightly with engineering to ensure the component system we built was performant, scalable, and maintainable. I was also responsible for maintaining and updating the internal Figma component library and creating developer documentation to facilitate the site-wide rollout.
          </Note>
        </Grid>

        <ZoomFigure
          src="/images/work/homerwebsite-light.webp"
          alt="Redesigned HOMER homepage on desktop and mobile"
          width={1920}
          height={1301}
        />

        <Insight>
          The site had to do two things simultaneously: earn the trust of a skeptical parent in seconds, and guide that same parent seamlessly from curiosity to conversion. Every design decision had to serve both.
        </Insight>
      </StorySection>

      <StorySection id="design-system" label="The work · Design system" heading="Design system first.">
        <Body>
          Before touching a single page, we established the foundation — color scheme, grid system, spacing rules, typography, and a responsive breakpoint structure covering mobile, tablet, and desktop. I stress-tested the new brand colors and styles against UI components, then created a new button system with clear guidelines for usage and implementation. The component system was built for flexibility and reusability, with clear states, responsive behavior, and accessibility baked in from the start — so design and engineering could move in parallel without constant back-and-forth.
        </Body>

        <div className={styles.group}>
          <Image src="/images/work/homerwebsite-brand-colors.png" alt="HOMER brand color palette: navy, coral, yellow, and teal" width={279} height={54} className={styles.palette} />

          <Grid>
            <ZoomFigure
              src="/images/work/homer-design-system-mocks.png"
              alt="Color scales, spacing tokens and the responsive grid"
              width={1115}
              height={2104}
              ratio="4 / 3"
              position="top"
              caption="Color, spacing and grid"
            />
            <ZoomFigure
              src="/images/work/buttons-links.png"
              alt="Buttons and links, with states"
              width={1092}
              height={740}
              ratio="4 / 3"
              caption="Buttons and links"
            />
          </Grid>

          <p className="t-small">
            Foundation documentation for color scales, spacing tokens, and breakpoint grid behavior across mobile, tablet, and desktop.
          </p>
        </div>
      </StorySection>

      <StorySection id="key-pages" label="The work · Key pages" heading="Homepage.">
        <Body>
          The homepage was the highest-stakes surface — a highly cross-functional page built in close collaboration with brand partners and multiple stakeholders. We restructured the hero and supporting sections to tell a clear, emotionally resonant story, combining aspirational messaging, product benefits, and social proof in a concise, scrollable narrative. Modular components allowed for dynamic content updates and A/B testing without requiring engineering involvement.
        </Body>

        <ZoomFigure
          src="/images/work/Home_Mobile-light.webp"
          alt="HOMER homepage on three phones"
          width={2400}
          height={1442}
        />

        <Stack>
          <h3 className="t-card">Explore Kits launch page</h3>
          <Body>
            Working closely with the physical kit designers and the marketing team, I designed the Explore Kits product page from scratch — including new components like the product detail carousel. The page balanced product education, age-appropriate guidance, and clear purchasing pathways, while flexible content modules let the marketing team update offers and seasonal bundles independently.
          </Body>
        </Stack>

        <ZoomFigure
          src="/images/work/Explore_mobile-light.webp"
          alt="Explore Kits product page on three phones"
          width={2400}
          height={1442}
        />

        <Stack>
          <h3 className="t-card">Full page suite</h3>
          <Body>
            Beyond the homepage, the redesign covered the full site: Why HOMER, About, Subject pages, Learn and Grow landing pages, Careers, and more. Each page was built on the same token-based component system, ensuring brand consistency at scale without manual QA on every update.
          </Body>
          <LinkButtons
            links={[
              ["See it live", "https://learnwithhomer.com/"],
            ]}
          />
        </Stack>

        <PagePicker pages={PAGES} />
      </StorySection>

      <StorySection
        id="outcome"
        label="Outcome"
        heading="A stronger digital presence for HOMER’s next growth chapter."
      >
        <Body>
          After three months, the redesigned site reflected HOMER’s updated branding and full product offering — creating the foundation for subscription plan launches that drove increased Convert to Pay and Annual plan adoptions. The modular component system empowered both design and marketing teams to iterate quickly, launch campaigns, and maintain brand consistency as the product and content continued to evolve.
        </Body>
      </StorySection>

      <StorySection id="reflection" label="Reflection" heading="Looking back.">
        <Reflection
          differently="The design system documentation was strong internally, but I’d invest more in making it self-service for the marketing team earlier. There was a period where content updates required more design involvement than they should have — building that capability from day one would have freed up capacity on both sides."
          protect="The decision to build the system before the pages. It added time upfront but paid off every time a new page needed to spin up quickly or a campaign required a layout variation. The foundation made everything downstream faster and more consistent."
        />
      </StorySection>
    </>
  );
}

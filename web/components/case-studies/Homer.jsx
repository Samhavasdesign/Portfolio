import {
  Body,
  Goals,
  Grid,
  Insight,
  LinkButtons,
  Note,
  Picture,
  Reflection,
  Stack,
  StorySection,
} from "./CaseStudyParts";
import PagePicker from "./PagePicker";
import VideoFigure from "./VideoFigure";
import ZoomFigure from "./ZoomFigure";
import styles from "./caseStudy.module.css";

const WEBSITE_PAGES = [
  { name: "Homepage", src: "/images/work/homerwebsiteimage1.webp", width: 1115, height: 4544 },
  { name: "HOMER Method", src: "/images/work/homerwebsiteimage3.webp", width: 1115, height: 4641 },
  { name: "About", src: "/images/work/homerwebsiteimage4.webp", width: 1115, height: 4298 },
  { name: "Learn & Grow", src: "/images/work/homerwebsiteimage5.webp", width: 1115, height: 4791 },
  { name: "Ages 2–8", src: "/images/work/homerwebsiteimage6.webp", width: 1115, height: 4568 },
  { name: "Subjects", src: "/images/work/homerwebsiteimage7.webp", width: 1115, height: 3007 },
  { name: "Careers", src: "/images/work/homerwebsiteimage8.webp", width: 1115, height: 4096 },
];

export default function Homer() {
  return (
    <>
      <StorySection
        id="overview"
        label="Overview"
        lede="A comprehensive early learning platform for children ages 2–8, built to replace two separate apps with a single personalized experience. HOMER had the content. We had to make it navigable by a two-year-old."
      >
        <Grid min={300}>
          <Note label="The context">
            HOMER Learning had built a strong product in HOMER Reading — an app proven to increase early reading scores by 74% with just 15 minutes a day. But the company’s ambition had grown. The goal was to merge HOMER Reading and HOMER Stories into a single unified platform spanning reading, math, social-emotional learning, creativity, and thinking skills. That meant throwing out the old architecture entirely and starting from scratch.
          </Note>
          <Note label="My role">
            I joined as a product designer partnering with the design lead on what was effectively a zero-to-one rebuild of HOMER’s core product. The scope covered end-to-end UX — information architecture, interaction design, design system, and final UI — across iOS and Android. I worked within an agile sprint process alongside a product manager, user researchers, engineers, curriculum experts, illustrators, animators, and a marketing team.
          </Note>
        </Grid>

        <VideoFigure
          src="/images/work/homer-landing-page-3x2.mp4"
          label="HOMER landing page screen recording"
        />
      </StorySection>

      <StorySection
        id="research"
        label="Research"
        heading="The hardest design constraint wasn’t the content library. It was the user."
      >
        <Stack>
          <h3 className="t-card">Before the redesign</h3>
          <Grid min={220}>
            <Picture
              src="/images/homer/legacyhomer-light.webp"
              alt="Legacy HOMER app homepage"
              width={1000}
              height={750}
              ratio="4 / 3"
              caption="Homescreen"
            />
            <Picture
              src="/images/homer/legacyreadingpathway-light.webp"
              alt="Legacy HOMER reading pathway screen"
              width={1000}
              height={750}
              ratio="4 / 3"
              caption="Reading pathway"
            />
            <Picture
              src="/images/homer/legacylessonsmenu-light.webp"
              alt="Legacy HOMER lesson menu screen"
              width={1000}
              height={750}
              ratio="4 / 3"
              caption="Lesson menu"
            />
          </Grid>
        </Stack>

        <Body>
          Before touching screens, I spent significant time with HOMER’s learning and curriculum experts and immersed myself in research on child psychology and developing motor skills. Children ages 2–8 have an extremely low tolerance for frustration, limited literacy, and no patience for hierarchy. Every assumption I brought in from adult product design had to be pressure-tested against that reality.
        </Body>

        <Insight>
          A 2-year-old navigating alone means every extra tap is a potential exit point. Content should never be more than 3 taps away.
        </Insight>

        <ZoomFigure
          src="/images/homer/brainstormfigjam.jpg"
          alt="FigJam board on child development constraints and the legacy pathway model"
          width={1536}
          height={1024}
          caption="Research synthesis — constraints from child development and the legacy pathway model."
        />

        <Body>
          We also inherited a specific challenge from the previous app: HOMER Reading had used a centralized learning pathway model that worked well for a single subject but couldn’t scale to a multi-subject platform. We needed a new architecture from the ground up.
        </Body>
      </StorySection>

      <StorySection
        id="objectives"
        label="Objectives"
        heading="Three goals. Each tied to something measurable."
      >
        <Goals
          goals={[
            ["Make content discovery work without reading", "The new platform had hundreds of pieces of content across five subject areas. Kids couldn’t rely on labels or categories. Navigation had to work through visual recognition, age-appropriate iconography, and a shallow hierarchy that kept the main menu always within a few taps."],
            ["Design for two audiences in one app", "HOMER Learn & Grow had to serve children independently while giving parents visibility and control. Parent-facing screens, settings, and alerts needed to coexist without confusing young users — using age gates, muted visual hierarchy for adult UI, and clear exit paths if a child accidentally triggered a parent screen."],
            ["Build in delight that earns its place", "Moments of joy — Lottie animations, in-app transitions, sound design — are what make children come back. They’re also the first things cut when timelines compress. Advocating for these wasn’t just a design preference; it was a retention argument."],
          ]}
        />
      </StorySection>

      <StorySection
        id="solution"
        label="Solution"
        heading="A shallow architecture, a flexible grid, and a design system built to grow."
      >
        <Body>
          The core navigation decision was a deliberately shallow information hierarchy — a flexible grid of content categories on the main menu, organized by age and emotional scheduling needs, so that kids were never more than a few taps from anything. Button placement on the main menu adapts based on the child’s age, making the experience feel personalized without requiring any input from the child.
        </Body>

        <ZoomFigure
          src="/images/work/homer-img-10-light.webp"
          alt="Learn & Grow information architecture beside the finished screens"
          width={3840}
          height={2559}
          label="UX audit: Improved content discovery"
          caption="Learn & Grow information architecture and core app flow"
        />

        <Stack>
          <h3 className="t-card">From concept to foundation</h3>
          <Body>
            We built the design system from scratch — streamlining button styles, states, and positioning to create consistent UI patterns that supported intuitive navigation. Every button and illustration was tested with real children to ensure they were communicating clearly before going into production.
          </Body>
          <Body>
            For the parent experience, we used age gates and visually subordinate UI to keep parent-facing screens accessible but unobtrusive — always pairing them with voice-over instruction and easy exit paths for kids who wandered in accidentally.
          </Body>
        </Stack>

        <ZoomFigure
          src="/images/work/homer-learn-grow-ui-light.webp"
          alt="Design system documentation: components, offline flow, navigation elements and motion timeline"
          width={2304}
          height={1536}
          caption="Examples of our build for the design system and interaction framework"
        />

        <Stack>
          <h3 className="t-card">Using motion to create delight and engagement</h3>
          <Body>
            The delight layer — Lottie animations, in-app transitions, sound effects — was designed in close collaboration with the illustration and animation team, and advocated for at every roadmap review. These moments aren’t decoration; they’re what make a children’s app feel alive and keep young learners coming back.
          </Body>
        </Stack>

        <Stack>
          <p className="t-label">Menu transitions and payoff animations</p>
          <Grid>
            <Picture
              src="/images/work/lotties1-light.webp"
              alt="Learn & Grow subject thumbnails in a grid with playful motion and color"
              width={960}
              height={957}
            />
            <div className={styles.pair}>
              <Picture
                src="/images/work/lotties2-light.webp"
                alt="Celebration animation with a bird in a plane towing a You did it banner"
                width={960}
                height={461}
              />
              <Picture
                src="/images/work/lotties3-light.webp"
                alt="Moose character in a circular frame with confetti and geometric shapes"
                width={960}
                height={461}
              />
            </div>
          </Grid>
        </Stack>

        <Stack>
          <h3 className="t-card">After the redesign</h3>
          <Picture
            src="/images/work/homer-after-marketing.png"
            alt="HOMER Learn & Grow on a tablet with subject tiles for Math, Reading, and Stories beside the HOMER cat mascot"
            width={1024}
            height={734}
          />
          <Grid>
            <Picture
              src="/images/work/homer-after-home.png"
              alt="HOMER Learn & Grow redesigned home screen with centered play control and grown-ups entry"
              width={996}
              height={748}
              ratio="4 / 3"
              caption="Home"
            />
            <Picture
              src="/images/work/homer-after-mainmenu.png"
              alt="HOMER main menu with subject tiles in a shallow category grid"
              width={968}
              height={728}
              ratio="4 / 3"
              caption="Main menu"
            />
            <Picture
              src="/images/work/homer-after-contentmenu.png"
              alt="Content menu with featured unit and grid of lesson artwork thumbnails"
              width={980}
              height={740}
              ratio="4 / 3"
              caption="Content menu"
            />
            <Picture
              src="/images/work/homer-after-readingpath.png"
              alt="Holly’s learning path with a single lesson card on a simplified progress line"
              width={1004}
              height={748}
              ratio="4 / 3"
              caption="Reading pathway"
            />
          </Grid>
        </Stack>
      </StorySection>

      <StorySection
        id="process"
        label="Process"
        heading="Zero-to-one in sprints — systems, specialists, and constant kid testing."
      >
        <Grid min={300}>
          <Note label="How the team worked">
            We ran in agile sprints with tight feedback loops between design, product, research, and engineering — and we treated curriculum experts as design partners, not reviewers at the end. That rhythm let us kill dead-ends early and keep the IA decisions tied to real child behavior.
          </Note>
          <Note label="What stayed non-negotiable">
            Child sessions stayed on the calendar even when timelines compressed. The shallow architecture, parent gates, and design system foundations were the scaffolding everything else hung on — so we protected testing and system consistency the same way we protected launch scope.
          </Note>
        </Grid>
      </StorySection>

      <StorySection
        id="outcome"
        label="Outcome"
        heading="The app launched to press coverage and a 25% increase in child engagement."
      >
        <Stack>
          <Body>
            HOMER Learn & Grow shipped as a full platform replacement — not an update, a complete reimagination — and was covered by Business Wire at launch. The redesigned navigation and optimized core app flows drove a 25% increase in child engagement across the 2–6 age range, validated through playtesting and iterative UX improvements.
          </Body>
          <Body>
            The platform replaced both HOMER Reading and HOMER Stories while preserving existing users’ reading pathways, expanding the curriculum to five subject areas, and earning KidSAFE certification. It remains HOMER’s core product today.
          </Body>
          <Body>
            The shallow architecture proved its worth immediately — children could navigate independently, which was the product’s central promise to parents: guilt-free, educational screen time, any time, anywhere.
          </Body>
        </Stack>
      </StorySection>

      <StorySection
        id="website"
        label="Website"
        heading="The website had to catch up with the app."
      >
        <Body>
          HOMER had grown from a reading app into a full early learning platform, and its marketing site didn’t show it. With a fellow designer, under a design director, I turned a new brand direction into a component system and a full site redesign that reached over 2 million families. We built the system before the pages, so the marketing team could update content and run A/B tests without engineering.
        </Body>

        <PagePicker pages={WEBSITE_PAGES} />

        <LinkButtons
          links={[
            ["See it live", "https://learnwithhomer.com/"],
          ]}
        />
      </StorySection>

      <StorySection id="reflection" label="Reflection" heading="Looking back">
        <Reflection
          differently={[
            "I’d push harder for delight from the start of the roadmap conversation, not at the end. Lottie animations and sound design were consistently the first things cut under timeline pressure — but they’re also what makes a children’s app actually sticky. Making the retention case for those moments earlier, with data, would have protected more of them.",
            "I’d also advocate for more structured testing with the youngest users — ages 2–3 — where our signal was weakest and assumptions were most likely to break down.",
          ]}
          protect={[
            "The decision to design the system from scratch rather than retrofit the old architecture. Starting with a clean design system meant consistent patterns, faster iteration, and a product that felt cohesive from day one.",
            "And the relationships with curriculum and learning experts. Designing for children without deep subject matter input is a liability. That cross-functional trust was what kept the product honest.",
          ]}
        />
      </StorySection>

      <StorySection
        id="see-it-in-action"
        label="See it in action"
        heading="Play a lesson, or download it yourself."
      >
        <Body>
          The app is available on iOS and Android.
        </Body>

        <a href="https://www.beginlearning.com/homer/pdp#:~:text=See%20It%20in%20Action%20%E2%80%93%20Play%20a%20Lesson%20Free!" target="_blank" rel="noopener noreferrer" aria-hidden="true" tabIndex={-1} className={styles.playLink}>
          <Picture
            src="/images/work/homer-begin-click-to-play-preview.jpg"
            alt=""
            width={1024}
            height={758}
          />
        </a>

        <LinkButtons
          links={[
            ["Play a lesson", "https://www.beginlearning.com/homer/pdp#:~:text=See%20It%20in%20Action%20%E2%80%93%20Play%20a%20Lesson%20Free!"],
            ["App Store", "https://apps.apple.com/us/app/homer-fun-learning-for-kids/id601437586"],
            ["Google Play", "https://play.google.com/store/apps/details?id=com.learnwithhomer.webapp&hl=en_US"],
          ]}
        />

        <p className="t-small">
          Note that the product has continued to evolve since the original 2020 launch — this case study reflects the work completed during my tenure.
        </p>
      </StorySection>
    </>
  );
}

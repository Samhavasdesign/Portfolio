import {
  Body,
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
            HOMER Reading was proven to increase early reading scores by 74% with just 15 minutes a day. The goal now was to merge it with HOMER Stories into one platform spanning reading, math, social-emotional learning, creativity, and thinking skills. That meant starting the architecture from scratch.
          </Note>
          <Note label="My role">
            I was a product designer partnering with the design lead on a zero-to-one rebuild, across information architecture, interaction design, design system, and final UI for iOS and Android.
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
        heading="The hardest design constraint was a user who couldn’t read yet."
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
          I started with HOMER’s curriculum experts and research on child psychology and motor skills. Children ages 2–8 have little tolerance for frustration, limited literacy, and no patience for hierarchy.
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
          HOMER Reading’s single learning pathway worked well for one subject but couldn’t scale to several, so we needed a new architecture.
        </Body>
      </StorySection>

      <StorySection
        id="solution"
        label="Solution"
        heading="A shallow architecture, a flexible grid, and a design system built to grow."
      >
        <Body>
          The main menu became a flexible grid of content categories, so kids were never more than a few taps from anything. Button placement adapts to the child’s age, which makes the app feel personal without asking the child for anything.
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
            We built the design system from scratch, and tested every button and illustration with real children before it went into production.
          </Body>
          <Body>
            Parent screens sit behind age gates in a quieter visual style, with voice-over instruction and an easy way out for kids who wander in.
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
            Lottie animations, transitions, and sound are what keep young learners coming back, and they’re the first things cut when timelines compress. I worked closely with the illustration and animation team and advocated for them at every roadmap review.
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
        <Body>
          We ran in agile sprints and treated curriculum experts as design partners, not reviewers at the end. Child testing sessions stayed on the calendar even when timelines compressed, which let us drop dead ends early and keep decisions tied to how kids really behave.
        </Body>
      </StorySection>

      <StorySection
        id="outcome"
        label="Outcome"
        heading="The app launched to press coverage and a 25% increase in child engagement."
      >
        <Stack>
          <Body>
            HOMER Learn & Grow replaced both apps and was announced on Business Wire in October 2020. The redesigned navigation and core flows drove a 25% increase in child engagement across the 2–6 age range, refined through rounds of playtesting.
          </Body>
          <Body>
            It kept existing users’ reading pathways, expanded the curriculum to five subject areas, and earned KidSAFE certification.
          </Body>
        </Stack>
      </StorySection>

      <StorySection
        id="website"
        label="Website"
        heading="The website had to catch up with the app."
      >
        <Body>
          HOMER had become a full early learning platform, but its marketing site didn’t show it. With a fellow designer, under a design director, I turned a new brand direction into a component system and a full redesign that reached over 2 million families. Building the system first let marketing update content and run A/B tests without engineering.
        </Body>

        <PagePicker pages={WEBSITE_PAGES} />

        <LinkButtons
          links={[
            ["See it live", "https://learnwithhomer.com/"],
          ]}
        />
      </StorySection>

      <StorySection id="reflection" label="Reflection" heading="Looking back.">
        <Reflection
          differently="I’d push harder for delight from the start of the roadmap conversation, not at the end, and make the retention case with data. I’d also advocate for more structured testing with ages 2–3, where our signal was weakest."
          protect="Designing the system from scratch rather than retrofitting the old architecture, and the relationships with curriculum and learning experts. That cross-functional trust kept the product honest."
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
          The product has evolved since the 2020 launch. This case study covers the work done during my tenure.
        </p>
      </StorySection>
    </>
  );
}

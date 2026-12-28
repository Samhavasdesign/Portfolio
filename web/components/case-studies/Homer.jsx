import {
  Body,
  Grid,
  Insight,
  LinkButtons,
  Note,
  Picture,
  Stack,
  StorySection,
} from "./CaseStudyParts";
import Image from "next/image";
import { ArchitectureShift, Consolidation } from "./HomerGraphics";
import PagePicker from "./PagePicker";
import VideoFigure from "./VideoFigure";
import ZoomFigure from "./ZoomFigure";
import shared from "./caseStudy.module.css";
import styles from "./homerGraphics.module.css";
import callout from "./ugcGraphics.module.css"; // the large result, as on the UGC page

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
    <div className={styles.roomy}>
      <StorySection id="challenge" label="The challenge" heading="From a reading app to a comprehensive learning platform.">
        <Stack>
          <Body>
            HOMER had two established products, HOMER Reading and HOMER Stories, but the company was evolving toward a much broader early learning experience.
          </Body>
          <Body>
            The goal was to bring both apps together into one platform spanning reading, math, social-emotional learning, creativity, and thinking skills.
          </Body>
          <Body>
            The existing architecture had been built around a single learning pathway. As the curriculum expanded, we needed a structure that could accommodate more content, more subjects, and different stages of development without making the experience harder to navigate.
          </Body>
        </Stack>

        <Note label="My role">
          I partnered with the design lead, product, engineering, and curriculum experts on the rebuild. My work spanned information architecture, interaction design, design systems, and final UI across iOS and Android.
        </Note>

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

        <Consolidation />
      </StorySection>

      <StorySection id="constraints" label="The design constraints" heading="More content shouldn’t mean more complexity.">
        <Stack>
          <Body>
            One of the biggest challenges was designing a platform that could grow alongside the curriculum while remaining intuitive enough for a two-year-old to use independently.
          </Body>
          <Body>
            Working with HOMER’s curriculum experts, we explored how children’s literacy, motor skills, and cognitive development influenced the way they interacted with the product.
          </Body>
          <Body>
            These considerations shaped how we approached navigation, content discovery, and the interaction framework.
          </Body>
        </Stack>

        <Insight label="The guiding principle">Content should never be more than three taps away.</Insight>

        <ZoomFigure
          src="/images/homer/brainstormfigjam.jpg"
          alt="FigJam board on child development constraints and the legacy pathway model"
          width={1536}
          height={1024}
          caption="Research synthesis — constraints from child development and the legacy pathway model."
        />
      </StorySection>

      <StorySection id="architecture" label="Rethinking the architecture" heading="Giving children more freedom to explore.">
        <Stack>
          <Body>
            HOMER Reading’s linear learning pathway worked well for a single subject, but it wasn’t flexible enough to support an entire learning platform.
          </Body>
          <Body>
            We introduced a shallow information architecture and a flexible grid of content categories, allowing children to explore different subjects without navigating through layers of menus.
          </Body>
          <Body>
            The experience also adapted to a child’s age, adjusting the placement of content while preserving a familiar interaction pattern.
          </Body>
          <Body>
            Importantly, existing users could continue accessing their reading pathways within the new platform.
          </Body>
        </Stack>

        <ArchitectureShift />

        <ZoomFigure
          src="/images/work/homer-img-10-light.webp"
          alt="Learn & Grow information architecture beside the finished screens"
          width={3840}
          height={2559}
          caption="Learn & Grow information architecture and core app flow"
        />

        <Grid min={220}>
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
      </StorySection>

      <StorySection id="scale" label="Building for scale" heading="Creating a foundation the product could grow on.">
        <Stack>
          <Body>
            With five subject areas and content designed for different developmental stages, the new experience needed a consistent design and interaction framework.
          </Body>
          <Body>
            We built the design system from scratch, establishing reusable components, navigation patterns, interaction states, and motion guidelines that could be applied across the platform.
          </Body>
          <Body>
            Working closely with illustration, animation, engineering, and curriculum teams helped us balance consistency with the playful, expressive qualities that made HOMER engaging for children.
          </Body>
        </Stack>

        <ZoomFigure
          src="/images/work/homer-learn-grow-ui-light.webp"
          alt="Design system documentation: components, offline flow, navigation elements and motion timeline"
          width={2304}
          height={1536}
          caption="Examples of our build for the design system and interaction framework"
        />

        <div className={styles.halves}>
          <Stack>
            <h3 className="t-card">Making delight part of the system</h3>
            <Body>
              Motion, sound, and celebration moments were an important part of the learning experience, rather than something to add at the end.
            </Body>
            <Body>
              I worked with the illustration and animation team to bring these moments into the product and advocated for them when competing priorities threatened to push them off the roadmap.
            </Body>
            <Body>
              We continued testing with children throughout development, using those observations to refine the experience as the product evolved.
            </Body>
          </Stack>
          <Picture
            src="/images/work/lotties1-light.webp"
            alt="Learn & Grow subject thumbnails in a grid with playful motion and color"
            width={960}
            height={957}
            caption="Menu transitions"
          />
        </div>

        <div className={styles.mosaic}>
          <Picture
            src="/images/work/homer-after-home.png"
            alt="HOMER Learn & Grow redesigned home screen with centered play control and grown-ups entry"
            width={996}
            height={748}
            ratio="4 / 3"
          />
          <div className={shared.pair}>
            <Picture
              src="/images/work/lotties2-light.webp"
              alt="Celebration animation with a moose in a circle, surrounded by confetti and geometric shapes"
              width={960}
              height={461}
            />
            <Picture
              src="/images/work/lotties3-light.webp"
              alt="Celebration animation with a bird in a plane towing a You did it banner"
              width={960}
              height={461}
            />
          </div>
        </div>
      </StorySection>

      <StorySection id="outcome" label="The outcome" heading="One platform, more possibilities.">
        <Body>
          HOMER Learn & Grow launched in 2020, replacing two separate apps with a single early learning platform.
        </Body>

        <div className="glow-group">
          <div className={callout.impact}>
            <div>
              <p className="t-label">HOMER Learn & Grow</p>
              <p className={`t-result data-gradient-text ${callout.big}`}>25%</p>
              <p className="t-subhead">increase in child engagement, <span className={styles.together}>ages 2–6</span></p>
            </div>
            <div className={styles.product25}>
              <Image
                src="/images/work/homer-after-marketing.png"
                alt="HOMER Learn & Grow on a tablet with subject tiles for Math, Reading, and Stories beside the HOMER cat mascot"
                width={1024}
                height={734}
              />
            </div>
          </div>
        </div>

        <Body>
          The unified experience expanded the curriculum to five subject areas while preserving existing users’ reading pathways. The new architecture gave HOMER a foundation to continue expanding its learning content without having to rethink the entire experience.
        </Body>

        <VideoFigure
          src="/images/work/homer-landing-page-3x2.mp4"
          label="A child using HOMER Learn & Grow on a tablet"
        />
      </StorySection>

      <StorySection id="website" label="Beyond the app" heading="Bringing the new product direction to the website.">
        <div className={styles.halves}>
          <Stack>
            <Body>
              As HOMER evolved into a broader learning platform, its marketing website needed to reflect that transformation.
            </Body>
            <Body>
              Working with another designer under the design director, I helped translate the new brand direction into a responsive website and reusable component system that gave marketing teams greater flexibility to update content and run experiments.
            </Body>
            <LinkButtons links={[["See it live", "https://learnwithhomer.com/"]]} />
          </Stack>
          <Picture
            src="/images/work/homerwebsite-light.webp"
            alt="HOMER marketing homepage on a laptop and a phone"
            width={1920}
            height={1301}
          />
        </div>

        <details className={styles.more}>
          <summary className="btn">
            More website pages
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="m3.5 6 4.5 4.5L12.5 6" />
            </svg>
          </summary>
          <PagePicker pages={WEBSITE_PAGES} />
        </details>
      </StorySection>

      <StorySection id="reflection" label="Reflection" heading="Designing for today without limiting tomorrow.">
        <Stack>
          <Body>
            This project taught me how important it is to consider the future of a product when making decisions about its architecture.
          </Body>
          <Body>
            We weren’t just merging two apps. We were creating a foundation that needed to support new subjects, more content, and children at different stages of development.
          </Body>
          <Body>
            Looking back, I’d advocate earlier for motion and delight as part of the product roadmap, while investing in more structured testing with our youngest users.
          </Body>
        </Stack>
      </StorySection>

      <StorySection id="see-it-in-action" label="See it in action" heading="Explore HOMER Learn & Grow.">
        <div className={styles.demo}>
          <a href="https://www.beginlearning.com/homer/pdp#:~:text=See%20It%20in%20Action%20%E2%80%93%20Play%20a%20Lesson%20Free!" target="_blank" rel="noopener noreferrer" aria-hidden="true" tabIndex={-1} className={shared.playLink}>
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
            The product has continued to evolve since its 2020 launch. This case study reflects the work completed during my tenure.
          </p>
        </div>
      </StorySection>
    </div>
  );
}

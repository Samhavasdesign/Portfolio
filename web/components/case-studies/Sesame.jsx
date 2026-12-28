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
import VideoFigure from "./VideoFigure";
import ZoomFigure from "./ZoomFigure";
import styles from "./caseStudy.module.css";

export default function Sesame() {
  return (
    <>
      <StorySection
        id="overview"
        label="Overview"
        lede="A social-emotional learning app for children ages 2–6, built in partnership with Sesame Workshop. Homer had the platform. I had 6 months to make it real."
      >
        <Grid min={300}>
          <Note label="The context">
            HOMER partnered with Sesame Workshop during the pandemic to help children who lacked in-person socialization identify emotions, manage feelings, and navigate peer relationships. To move faster, we reused structural components from the HOMER Learn &amp; Grow app I had worked on previously.
          </Note>
          <Note label="My role">
            I was lead designer, working across product, curriculum, engineering, and outside illustration vendors, and directly with the Sesame Workshop stakeholder team.
          </Note>
        </Grid>

        <VideoFigure
          src="/images/work/sesame-hero-carousel-1-app-3x2.mp4"
          label="Sesame app hero carousel screen recording"
        />
      </StorySection>

      <StorySection
        id="research"
        label="Research"
        heading="We spent a week in a design sprint before touching a single screen."
      >
        <Body>
          I researched around 20 apps in the SEL, wellness, and education space. Most were too adult-directed, too gamified, or too content-heavy for very young children. I then helped plan and facilitate a week-long sprint with around 20 people from HOMER and Sesame, and built personas for both children and their caregivers.
        </Body>

        <Grid>
          <ZoomFigure
            src="/images/work/SesameStCompetitiveAnalysis.jpg"
            alt="Competitive analysis of 20 apps across SEL, wellness and education"
            width={1536}
            height={1024}
            ratio="3 / 2"
            caption="Competitive analysis of around 20 apps"
          />
          <ZoomFigure
            src="/images/work/BrainstormingSession.png"
            alt="Design sprint board from the HOMER and Sesame Workshop teams"
            width={1536}
            height={1024}
            ratio="3 / 2"
            caption="Working session during the week-long sprint before screen design."
          />
        </Grid>

        <Body>
          We tested early navigation prototypes with 10 children ages 3–4. Where do they tap? Do they know the buildings and characters are tappable? Can they find their way back to favorite content?
        </Body>

        <Insight note="This single finding shaped every design decision that followed.">
          Children ages 3–4 couldn’t read category labels. Any navigation that relied on text would fail our youngest users.
        </Insight>
      </StorySection>

      <StorySection
        id="solution"
        label="Solution"
        heading="A neighborhood to explore instead of a menu to read."
      >
        <Stack>
          <h3 className="t-card">Main menu</h3>
          <Body>
            The main menu became an illustrated neighborhood map built from Sesame Street’s iconic locations, each representing a content theme. Children tapped places and characters instead of reading labels.
          </Body>
        </Stack>

        <Grid>
          <ZoomFigure
            src="/images/work/sesamest-menuconcepting.jpg"
            alt="Early concepts and wireframes for the main menu"
            width={1536}
            height={1024}
            ratio="3 / 2"
            caption="Concept and wireframes"
          />
          <ZoomFigure
            src="/images/work/sesame-img-10.jpg"
            alt="Finished neighborhood map menu"
            width={1024}
            height={680}
            ratio="3 / 2"
            caption="Finalized version"
          />
        </Grid>

        <Stack>
          <h3 className="t-card">Submenu: content navigation</h3>
          <Body>
            The submenu went through two full redesigns. The first used illustrated backgrounds with tappable characters. In testing, children tapped the scenery and missed the navigation. One child froze completely because she thought the screen was a video. We scrapped it entirely.
          </Body>
        </Stack>

        <Stack>
          <h4 className={`t-label ${styles.fail}`}>Version 1 — failed in prototype testing</h4>
          <Grid min={220}>
            <Picture
              src="/images/work/sesame-img-12-01.jpg"
              alt="First submenu, screen 1"
              width={930}
              height={526}
              ratio="16 / 9"
            />
            <Picture
              src="/images/work/sesame-img-12-02.jpg"
              alt="First submenu, screen 2"
              width={922}
              height={524}
              ratio="16 / 9"
            />
            <Picture
              src="/images/work/sesame-img-12-03.jpg"
              alt="First submenu, screen 3"
              width={928}
              height={526}
              ratio="16 / 9"
            />
          </Grid>
          <p className="t-small">
            Children confused interactive elements with video.
          </p>
        </Stack>

        <Stack>
          <h4 className="t-label">Version 2 — finalized</h4>
          <ZoomFigure
            src="/images/work/sesame-submenu-finalized.png"
            alt="Finalized submenu with scrolling content cards on a simple background"
            width={1024}
            height={561}
          />
          <Grid min={220}>
            <Picture
              src="/images/work/sesame-img-13-01.jpg"
              alt="Finalized submenu, screen 1"
              width={980}
              height={560}
              ratio="16 / 9"
            />
            <Picture
              src="/images/work/sesame-img-13-02.jpg"
              alt="Finalized submenu, screen 2"
              width={984}
              height={556}
              ratio="16 / 9"
            />
            <Picture
              src="/images/work/sesame-img-13-03.jpg"
              alt="Finalized submenu, screen 3"
              width={666}
              height={378}
              ratio="16 / 9"
            />
          </Grid>
          <p className="t-small">
            The version that made it into production.
          </p>
        </Stack>

        <Body>
          The second version put horizontally scrolling content cards on a plain, single-color background, with fewer things to tap at once. It was visually less ambitious, but significantly easier for children to navigate on their own.
        </Body>

        <Stack>
          <h3 className="t-card">Content flow</h3>
          <Body>
            Autoplay, gentle nudges, and payoff moments guided children through each themed sequence without a decision at every step.
          </Body>
        </Stack>

        <ZoomFigure
          src="/images/work/sesame-objective-03.jpg"
          alt="Content flow from unit menu to payoff screens"
          width={1024}
          height={848}
          caption="Content flow from unit menu through connective tissue and payoff screens."
        />
      </StorySection>

      <StorySection
        id="process"
        label="Process"
        heading="The hardest part was advocating for the user."
      >
        <Grid min={300}>
          <Note label="The stakeholder challenge">
            The Sesame Street team signed off on every aspect of the app, and protecting a brand families have trusted for decades mattered as much as usability. When the two pulled in different directions, I used what we saw in testing with children to make the case for the simpler option.
          </Note>
          <Note label="The mid-project pivot">
            Midway through, Sesame moved from random assortments to themed content units per location. That invalidated the submenus we’d already designed. Engineering hadn’t started on them yet, so we were able to pivot, but on a much tighter timeline.
          </Note>
        </Grid>
      </StorySection>

      <StorySection
        id="outcome"
        label="Outcome"
        heading="The app launched in 2022. It’s still reaching children today."
      >
        <Stack>
          <Body>
            I led the design through 2021, and the app shipped the next year across iOS, Android, and web. It has since reached over 500,000 downloads on Android alone. In testing, younger users understood the neighborhood significantly faster than a traditional menu, and found their way back to favorite content using spatial memory alone.
          </Body>
          <Body>
            The foundation proved durable. The app has since added more content, new exclusive classes, and physical kit bundles, all built on the same core architecture.
          </Body>
        </Stack>
      </StorySection>

      <StorySection id="reflection" label="Reflection" heading="Looking back.">
        <Reflection
          differently="Agree at the start on who has final design authority when brand and UX decisions conflict, and document the information architecture before design begins. I’d also test more with children under 3, where our signal was weakest."
          protect="The design sprint. Getting both organizations in the same room for a week before touching any screens was the single best investment we made. Every major decision that followed had a shared foundation."
        />
      </StorySection>

      <StorySection
        id="see-it-in-action"
        label="See it in action"
        heading="Play a game, or download it yourself."
      >
        <div className={styles.group}>
          <a href="https://www.beginlearning.com/sesame-digital/pdp#:~:text=See%20It%20in%20Action%20%E2%80%93%20Play%20a%20Game%20Free!" target="_blank" rel="noopener noreferrer" aria-hidden="true" tabIndex={-1} className={styles.playLink}>
            <Picture
              src="/images/work/sesame-begin-click-to-play-preview.png"
              alt=""
              width={1024}
              height={761}
            />
          </a>

          <LinkButtons
            links={[
              ["Play a game", "https://www.beginlearning.com/sesame-digital/pdp#:~:text=See%20It%20in%20Action%20%E2%80%93%20Play%20a%20Game%20Free!"],
              ["App Store", "https://apps.apple.com/us/app/learn-with-sesame-street/id1556706683"],
              ["Google Play", "https://play.google.com/store/apps/details?id=com.homer.sesame&hl=en_US"],
            ]}
          />

          <p className="t-small">
            Note: the product has continued to evolve since its 2022 launch — this case study reflects the work completed during my tenure.
          </p>
        </div>
      </StorySection>
    </>
  );
}

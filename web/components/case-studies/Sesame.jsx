import {
  Body,
  Grid,
  Insight,
  LinkButtons,
  Picture,
  Stack,
  StorySection,
} from "./CaseStudyParts";
import { ArchitecturePivot, DesignPrinciples, NavigationComparison, Outcome } from "./SesameGraphics";
import VideoFigure from "./VideoFigure";
import ZoomFigure from "./ZoomFigure";
import styles from "./caseStudy.module.css";

export default function Sesame() {
  return (
    <>
      <StorySection id="challenge" label="The challenge" heading="Helping children navigate big feelings with a little independence.">
        <Stack>
          <Body>
            During the pandemic, HOMER partnered with Sesame Workshop to create a digital experience that helped young children recognize emotions, manage feelings, and navigate social relationships.
          </Body>
          <Body>
            The challenge was creating an experience children could use independently, even if they couldn’t read, while staying true to Sesame Street’s educational mission and visual identity.
          </Body>
          <Body>
            We had six months to design the product. To move quickly, we reused parts of the existing HOMER platform while developing an entirely new learning experience.
          </Body>
        </Stack>

        <Stack>
          <h3 className="t-card">My role</h3>
          <Body>
            As lead product designer, I worked across product, curriculum, engineering, external illustration partners, and Sesame Workshop stakeholders. I helped define the experience from early discovery through final design, advocating for the needs of our youngest users along the way.
          </Body>
        </Stack>

        <VideoFigure
          src="/images/work/sesame-hero-carousel-1-app-3x2.mp4"
          label="Sesame app hero carousel screen recording"
        />
      </StorySection>

      <StorySection id="defining-the-product" label="Defining the product" heading="Aligning two organizations around one experience.">
        <Stack>
          <Body>
            Before designing screens, I researched around 20 products across early childhood education, wellness, and social-emotional learning. Many relied heavily on reading, adult guidance, or complex reward systems.
          </Body>
          <Body>
            I helped organize and facilitate a week-long design sprint with around 20 participants from HOMER and Sesame Workshop. Together, we explored the needs of children and caregivers and established a shared direction for the product.
          </Body>
        </Stack>

        <Grid>
          <ZoomFigure
            src="/images/work/SesameStCompetitiveAnalysis.jpg"
            alt="Summary of the competitive analysis of around 20 apps across social-emotional learning, wellness and education"
            width={1536}
            height={1024}
            ratio="3 / 2"
            caption="Competitive analysis, summarized after the project."
          />
          <ZoomFigure
            src="/images/work/BrainstormingSession.png"
            alt="Summary of the week-long design sprint, with child and caregiver personas"
            width={1536}
            height={1024}
            ratio="3 / 2"
            caption="Design sprint and personas, summarized after the project."
          />
        </Grid>
      </StorySection>

      <StorySection id="youngest-users" label="Designing for our youngest users" heading="Learning from how children actually interact.">
        <Stack>
          <Body>
            We tested early navigation prototypes with 10 children ages 3–4. At this age, observing behavior was particularly valuable because children couldn’t always articulate what was confusing or difficult.
          </Body>
          <Body>
            Where did they tap? What did they recognize as interactive? Could they find their way back to their favorite activities without help?
          </Body>
        </Stack>

        <Insight
          label="Key design insight"
          note="Instead, we needed to rely on familiar characters, recognizable places, clear visual cues, and predictable interactions."
        >
          Navigation couldn’t depend on a child’s ability to read.
        </Insight>

        <DesignPrinciples />
      </StorySection>

      <StorySection id="design" label="The design" heading="A neighborhood to explore instead of a menu to read.">
        <Body>
          Rather than organizing content into a traditional menu, we transformed Sesame Street’s familiar neighborhood into the main navigation. Each location represented a learning theme, allowing children to explore through visual recognition rather than written labels.
        </Body>

        <Grid>
          <ZoomFigure
            src="/images/work/sesamest-menuconcepting.jpg"
            alt="Summary of the early concepts and wireframes for the main menu"
            width={1536}
            height={1024}
            ratio="3 / 2"
            caption="Concept and wireframes, summarized after the project."
          />
          <ZoomFigure
            src="/images/work/sesame-img-10.jpg"
            alt="Finished neighborhood map menu"
            width={1024}
            height={680}
            ratio="3 / 2"
            caption="The final neighborhood map."
          />
        </Grid>

        <Stack>
          <h3 className="t-card">When immersive design got in the way</h3>
          <Body>
            Our first approach to content navigation used illustrated environments with tappable characters. Visually, it felt engaging. But when we put it in front of children, we saw something different.
          </Body>
          <Body>
            Children tapped the scenery, missed interactive elements, and struggled to understand what to do next. One child froze completely because she thought the screen was a video.
          </Body>
          <Body>
            We decided to rethink the navigation entirely.
          </Body>
        </Stack>

        <NavigationComparison />

        <Body>
          The final design introduced horizontally scrolling content cards with simplified backgrounds and clearer visual affordances. It was less visually elaborate, but easier for children to navigate independently.
        </Body>

        <Stack>
          <h3 className="t-card">Creating a guided learning experience</h3>
          <Body>
            We used autoplay, gentle prompts, and payoff moments to guide children through themed activities without requiring them to make a decision at every step.
          </Body>
        </Stack>

        <ZoomFigure
          src="/images/work/sesame-objective-03.jpg"
          alt="Content flow from the unit menu through each activity to the payoff screens"
          width={1024}
          height={848}
          caption="Content flow, from the unit menu to the payoff screens."
        />
      </StorySection>

      <StorySection id="leadership" label="Design leadership" heading="Balancing brand, curriculum, and the needs of real children.">
        <Stack>
          <Body>
            Sesame Workshop was closely involved in approving the experience, and protecting a brand that families had trusted for generations was an important part of the project.
          </Body>
          <Body>
            When brand preferences and usability needs pulled in different directions, I used what we saw in testing to make the case for the simpler option. This helped us make decisions based on how children actually interacted with the product.
          </Body>
        </Stack>

        <Stack>
          <h3 className="t-card">Adapting to a changing product direction</h3>
          <Body>
            Midway through the project, the content strategy shifted from individual activities to themed learning units. This meant rethinking the information architecture and content flows we’d already designed.
          </Body>
          <Body>
            Engineering hadn’t started on those screens, so we were able to adapt before development. The challenge was accommodating a significant change in direction while working within an increasingly tight timeline.
          </Body>
        </Stack>

        <ArchitecturePivot />
      </StorySection>

      <StorySection id="outcome" label="The outcome" heading="From concept to a launched product.">
        <Outcome>
          <Stack>
            <Body>
              I led the design through 2021, and the product launched in 2022 across iOS, Android, and web.
            </Body>
            <Body>
              During usability testing, we observed children navigating through familiar locations and returning to favorite content using spatial memory.
            </Body>
            <Body>
              The product has continued to evolve with additional learning content, classes, and physical learning kits.
            </Body>
          </Stack>
        </Outcome>
      </StorySection>

      <StorySection id="reflection" label="Reflection" heading="Sometimes the best design decision is letting go of a good idea.">
        <Stack>
          <Body>
            This project reinforced how important it is to separate what looks good from what actually works. Some of our most visually engaging concepts were the least intuitive for children.
          </Body>
          <Body>
            If I were doing it again, I’d establish clearer decision-making ownership between partner organizations, align on content architecture earlier, and spend more time testing with children under three.
          </Body>
          <Body>
            I’d absolutely protect the initial design sprint. Getting both organizations aligned early gave us a shared foundation to return to when things changed.
          </Body>
        </Stack>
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

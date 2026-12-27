import Arrow from "@/components/ui/Arrow";
import ContactModal from "@/components/ContactModal";
import PhotoPile from "@/components/PhotoPile";
import TarotDeck from "@/components/TarotDeck";

export default function AboutSection() {
  return (
    <section id="about" className="home-section split-section about-section" aria-labelledby="about-heading">
      <div id="about-copy" data-reveal="header">
        <h2 id="about-heading" className="t-section">Get to know me</h2>
        <div className="split-copy">
          <p className="t-body">
            Hi, I’m Samantha, but most people call me Sam. I’ve spent over 13 years in design,
            starting in brand and marketing before moving into product. I’ve always had an eye for
            detail and a love for good design.
          </p>
          <p className="t-body">
            I’m naturally curious and happiest when I’m learning something new. I’ve explored 30+
            countries, collecting experiences, friendships, and perspectives along the way.
          </p>
          <p className="t-body">
            Outside of work, you’ll usually find me near the ocean or chasing the sun. I love
            staying active, hiking, and improving my surf skills.
          </p>
          <p className="t-body">
            Originally from Rhode Island, with roots in New York and a soft spot for Cape Town. Open
            to remote roles, contract work, and creative collaborations!
          </p>
        </div>
        <ContactModal triggerClassName="btn about-contact" triggerLabel={<>Get in touch<Arrow /></>} />
      </div>

      <div className="about-extras glow-group" data-reveal="portrait">
        <PhotoPile />
        <TarotDeck clearOf="about-copy" />
      </div>
    </section>
  );
}

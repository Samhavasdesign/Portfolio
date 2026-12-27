import Image from "next/image";
import Arrow from "@/components/ui/Arrow";

export default function AboutSection() {
  return (
    <section id="about" className="home-section split-section" aria-labelledby="about-heading">
      <div className="split-col about-portrait" data-reveal="portrait">
        <Image
          src="/images/about-portrait.png"
          alt="Samantha Havas portrait"
          width={949}
          height={949}
          sizes="(max-width: 720px) 100vw, 45vw"
        />
      </div>

      <div className="split-col" data-reveal="header">
        <h2 id="about-heading" className="t-section">About me</h2>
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
        <a href="mailto:samhavasdesign@gmail.com" className="btn about-contact">
          Get in touch
          <Arrow />
        </a>
      </div>
    </section>
  );
}

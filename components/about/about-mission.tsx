import { Building2, Compass, Globe2, Layers, Sprout } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import styles from "./about-mission.module.css";

const timeline = [
  {
    year: "2022",
    icon: Sprout,
    title: "Born from Passion",
    description: "MIGHTYSCAPE began as a pursuit by engineers who believed technology should be more human. Fueled by late nights, bold ideas, and the belief that something meaningful was missing — we started building with love, not just logic."
  },
  {
    year: "2023",
    icon: Layers,
    title: "Crafting the Core",
    description: "We weren't chasing trends — we were crafting tools we wished existed. This year was about shaping our identity, growing our team of passionate builders, and laying the foundation for products that solve real-world challenges with soul."
  },
  {
    year: "2024",
    icon: Building2,
    featured: true,
    title: "Official Foundation",
    description: "MIGHTYSCAPE PRIVATE LIMITED was officially founded. Not just a company — a collective of creators who care deeply about clients, users, and teammates. We made it official, but the heart remained the same."
  },
  {
    year: "2025",
    icon: Compass,
    title: "Driven by Purpose",
    description: "With products like PureIPTV, LIVELINK OTT, HostLink, and Digital Signage evolving fast, our mission became clearer: to build with purpose, to serve with integrity, and to always put people — clients and teammates — at the center of every line of code."
  },
  {
    year: "2026",
    icon: Globe2,
    title: "Market Expansion & Client Success",
    description: "Successfully launched our suite of platforms — PureIPTV, LiveLink OTT, HostLink, and Digital Signage — to the global market, delivering exceptional experiences to delighted clients and thousands of happy daily users."
  }
];

export default function AboutMission() {
  return (
    <section className="mission-section py-16 md:py-24">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">
            Our Mission & Vision
          </h2>
          <p className="text-xl text-muted-foreground">
            We're on a mission to transform businesses through innovative technology solutions.
            Our vision is to be the partner of choice for companies looking to thrive in the digital age.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16 max-w-7xl mx-auto">
          <div>
            <Card className="border-primary/20 bg-primary/5 h-full">
              <CardHeader>
                <CardTitle>Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  To empower businesses with technology solutions that are scalable, 
                  secure, and future-ready. We're committed to solving real-world 
                  challenges through innovative software that makes a tangible difference 
                  for our clients and their customers.
                </p>
              </CardContent>
            </Card>
          </div>
          
          <div>
            <Card className="border-secondary/20 bg-secondary/5 h-full">
              <CardHeader>
                <CardTitle>Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  To be recognized globally as a leader in technology innovation, 
                  known for our exceptional products, services, and the positive 
                  impact we create. We envision a world where technology enhances 
                  human experiences and drives sustainable growth for businesses of all sizes.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
        
        <section className={styles.journey} aria-labelledby="journey-heading">
          <div className={styles.intro}>
            <h3 id="journey-heading" className={`${styles.heading} text-3xl font-bold`}>
              <span className={styles.eyebrow}>Our Journey</span>
              <span>From Passion to Possibility</span>
            </h3>
            <p>A journey of ideas, people, and purpose — building technology that creates real impact.</p>
          </div>

          <ol className={styles.timeline} role="list">
            {timeline.map(({ year, icon: Icon, title, description, featured }) => (
              <li key={year} className={featured ? styles.featured : undefined}>
                <div className={styles.milestone}>
                  <span className={styles.icon}><Icon aria-hidden="true" /></span>
                  <time dateTime={year}>{year}</time>
                </div>
                <span className={styles.track} aria-hidden="true" />
                <h4>{title}</h4>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </section>
  );
}

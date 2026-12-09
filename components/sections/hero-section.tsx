"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getOccasionState } from "@/lib/occasions";

const lightOffsets = [0, 4, 7, 9, 10, 9, 7, 4, 0];
const snowPositions = [8, 21, 33, 48, 60, 74, 85, 96];

export default function HeroSection() {
  const [occasion, setOccasion] = useState<ReturnType<typeof getOccasionState>["active"]>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;

    function refreshOccasion() {
      clearTimeout(timer);
      const now = Date.now();
      const { active, nextChange } = getOccasionState(now);
      setOccasion(active);
      if (Number.isFinite(nextChange)) {
        timer = setTimeout(refreshOccasion, Math.min(nextChange - now, 86_400_000));
      }
    }

    refreshOccasion();
    window.addEventListener("focus", refreshOccasion);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("focus", refreshOccasion);
    };
  }, []);

  const occasionColors = occasion ? {
    "--occasion-accent": occasion.accent,
    "--occasion-surface": occasion.surface,
    "--occasion-light": occasion.light,
  } as CSSProperties : undefined;

  return (
    <section className="home-hero" style={occasionColors}>
      {occasion?.greeting && (
        <p className="occasion-banner">
          <Sparkles aria-hidden="true" />
          <span>{occasion.greeting}</span>
          <Sparkles aria-hidden="true" />
        </p>
      )}
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            Leading Software Development Company in Kerala
          </p>
          <h1>
            We Build <span>Future-Ready</span> IPTV &amp; OTT Platform Solutions
          </h1>
          <p className="hero-description">
            Premier software development company in Kerala specializing in IPTV and OTT platform solutions,
            mobile and web app development, digital signage solutions, DRM, CDN, and custom software development services.
          </p>
          <div className="hero-actions">
            <Button asChild size="lg">
              <Link href="/products">Explore Our IPTV &amp; OTT Solutions</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">Get Custom Development Quote</Link>
            </Button>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-frame">
            <Image
              src="/css/66741775b4fcc728ced7b3bf_hero.webp"
              alt="Two colleagues working together on a laptop"
              fill
              priority
              sizes="(min-width: 1024px) 46vw, 94vw"
              className="object-cover"
            />
          </div>
          {occasion && (
            <div className="occasion-decoration" aria-hidden="true">
              <div className="occasion-lights">
                {lightOffsets.map((offset, index) => (
                  <span
                    key={index}
                    style={{
                      "--light-drop": `${offset}px`,
                      "--light-delay": `${-index * 0.38}s`,
                    } as CSSProperties}
                  />
                ))}
              </div>
              <div className="occasion-snow">
                {snowPositions.map((position, index) => (
                  <span
                    key={position}
                    style={{
                      "--snow-left": `${position}%`,
                      "--snow-delay": `${-index * 1.37}s`,
                      "--snow-duration": `${7 + index % 4}s`,
                      "--snow-size": `${3 + index % 3}px`,
                    } as CSSProperties}
                  />
                ))}
              </div>
              <div className="occasion-illustration">
                <Image
                  src={occasion.illustration}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 11vw, 24vw"
                  className="object-contain object-bottom"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

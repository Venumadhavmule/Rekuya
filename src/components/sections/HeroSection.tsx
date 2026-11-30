"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { assetUrl } from "@/lib/assets";
import { gsap, refreshScrollTriggerOnFontsReady, useGSAP } from "@/lib/gsap";
import styles from "./HeroSection.module.css";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const cancelRefresh = refreshScrollTriggerOnFontsReady();
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-hero-picture]", {
        scale: 1.035,
        duration: 1.35,
        ease: "power2.out",
        clearProps: "transform",
      });
    });

    return () => {
      cancelRefresh();
      media.revert();
    };
  }, { scope: heroRef });

  return (
    <section id="hero" ref={heroRef} className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.main}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>House of Atreyapuram</p>
          <h1 id="hero-title" className={styles.title}>
            Atreyapuram<br />
            Pootharekulu,<br />
            <em>folded by hand.</em>
          </h1>
          <p className={styles.description}>
            Andhra’s paper-thin rice sweet. Crisp, translucent folds with warm ghee and
            fillings from classic bellam jaggery to roasted dry fruits.
          </p>
          <div className={styles.actions}>
            <a className={styles.primary} href="#flavor-showcase">
              Shop Pootharekulu <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a className={styles.secondary} href="#craft-sequence">
              See how it’s made <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <figure className={styles.visual}>
          <div className={styles.photo} data-hero-picture>
            <Image
              src={assetUrl("/images/landing/brass-platter.webp")}
              alt="Paper-thin Pootharekulu with pistachio flecks and visible layers on a brass platter"
              fill
              preload
              sizes="(max-width: 767px) 100vw, 58vw"
              className={styles.image}
            />
          </div>
          <figcaption className={styles.caption}>
            <span>Dry Fruit Pootharekulu</span>
            <span>Andhra Pradesh, India</span>
          </figcaption>
        </figure>
      </div>

      <div className={styles.links}>
        <div className={styles.linksInner}>
          <p>Traditional folds, new fillings.</p>
          <div>
            <a href="#flavor-showcase">
              Explore 12 flavors <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a href="#royal-gift-box">
              Find a gift box <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

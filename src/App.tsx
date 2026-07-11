/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown, Plus, ArrowUpRight } from "lucide-react";
import ConciergeChatWidget from "./components/ai-concierge/ConciergeChatWidget";

gsap.registerPlugin(ScrollTrigger);

const clientData = [
  {
    id: 1,
    name: "James Thornton",
    role: "First-time Buyer",
    quote: "The team guided us through every step of purchasing our first luxury apartment. Truly professional and transparent from day one.",
    image: "https://res.cloudinary.com/dhkyla1rv/image/upload/v1783518995/james.jpg"
  },
  {
    id: 2,
    name: "Elena Vasquez", 
    role: "Property Seller",
    quote: "Sold my downtown penthouse in under two weeks at asking price. The marketing strategy and network they have is unmatched.",
    image: "https://res.cloudinary.com/dhkyla1rv/image/upload/v1783518996/elena.jpg"
  },
  {
    id: 3,
    name: "David Okafor",
    role: "Luxury Home Buyers", 
    quote: "Their knowledge of off-market listings saved us months of searching. We found our forever home through their exclusive network.",
    image: "https://res.cloudinary.com/dhkyla1rv/image/upload/v1783518996/David.jpg"
  },
  {
    id: 4,
    name: "Michael Chen",
    role: "Real Estate Investor",
    quote: "As an overseas investor, I needed a team I could fully trust. They managed everything remotely with complete transparency.",
    image: "https://res.cloudinary.com/dhkyla1rv/image/upload/v1783518997/michael.jpg"
  }
];

interface PropertyItem {
  title: string;
  location: string;
  price: string;
  type: string;
  beds: number;
  baths: number;
  area: number;
  description: string;
  features: string[];
  image: string;
}

const propertyData: PropertyItem[] = [
  {
    title: "Horizon Marina Villa",
    location: "Dubai Marina, UAE",
    price: "$1,248,000",
    type: "For Sale",
    beds: 4,
    baths: 3,
    area: 320,
    description: "A stunning contemporary villa offering panoramic marina views, premium finishes throughout, private pool and landscaped garden. Ideal for discerning buyers seeking luxury waterfront living.",
    features: ["Private Pool", "Smart Home", "Sea View", "2 Parking"],
    image: "https://res.cloudinary.com/dhkyla1rv/image/upload/v1783517628/1048986938332426667.jpg"
  },
  {
    title: "Sky Residences Penthouse",
    location: "Downtown Dubai, UAE",
    price: "$2,850,000",
    type: "For Sale",
    beds: 5,
    baths: 4,
    area: 480,
    description: "An extraordinary penthouse with breathtaking city skyline views, bespoke interiors, and rooftop terrace access.",
    features: ["Rooftop Terrace", "Concierge", "City View", "3 Parking"],
    image: "https://res.cloudinary.com/dhkyla1rv/image/upload/v1783517632/da99e49077a9c7ef8587f2b4c689b0fe.jpg"
  },
  {
    title: "Elite Beachfront Mansion",
    location: "Palm Jumeirah, Dubai",
    price: "$5,400,000",
    type: "For Sale",
    beds: 6,
    baths: 7,
    area: 750,
    description: "An ultra-exclusive beachfront mansion with private beach access, custom infinity pool, cinema room, and luxury finishes.",
    features: ["Beachfront", "Infinity Pool", "Private Cinema", "Smart Security"],
    image: "https://res.cloudinary.com/dhkyla1rv/image/upload/v1783517637/861243128782592550.jpg"
  },
  {
    title: "Oasis Modern Estate",
    location: "Al Barari, Dubai",
    price: "$3,150,000",
    type: "For Sale",
    beds: 5,
    baths: 5,
    area: 520,
    description: "A beautiful oasis surrounded by lush greenery, featuring high ceilings, open-plan layouts, floor-to-ceiling windows, and smart automation.",
    features: ["Green Surroundings", "High Ceilings", "Solar Panels", "Gym Room"],
    image: "https://res.cloudinary.com/dhkyla1rv/image/upload/v1783517638/493636809176561658.jpg"
  },
  {
    title: "Sanctuary Heights Villa",
    location: "Emirates Hills, Dubai",
    price: "$4,890,000",
    type: "For Sale",
    beds: 6,
    baths: 6,
    area: 680,
    description: "A prestigious elevated estate overlooking the golf course, with high-end designer furniture, grand foyer, and expansive terraces.",
    features: ["Golf Course View", "Grand Foyer", "Expansive Terrace", "Wine Cellar"],
    image: "https://res.cloudinary.com/dhkyla1rv/image/upload/v1783503400/Modern_building_exterior_desert___202607081101_1.jpg"
  }
];

const journalArticles = [
  {
    id: 1,
    title: "The Art of Luxury Interior Design",
    description: "Discover expert tips for crafting elegant interiors that blend luxury with functionality in modern real estate.",
    image: "https://res.cloudinary.com/dhkyla1rv/image/upload/v1783517632/da99e49077a9c7ef8587f2b4c689b0fe.jpg"
  },
  {
    id: 2,
    title: "Smart Home Technology Guide",
    description: "Explore cutting-edge smart home integrations that increase property value and enhance daily living.",
    image: "https://res.cloudinary.com/dhkyla1rv/image/upload/v1783517628/1048986938332426667.jpg"
  },
  {
    id: 3,
    title: "Creating Outdoor Living Spaces",
    description: "Transform your property's outdoor areas into stunning lifestyle extensions that captivate buyers.",
    image: "https://res.cloudinary.com/dhkyla1rv/image/upload/v1783517637/861243128782592550.jpg"
  },
  {
    id: 4,
    title: "Fresh and Inviting Modern Facades",
    description: "Learn how premium facade design elevates curb appeal and maximizes first impression value.",
    image: "https://res.cloudinary.com/dhkyla1rv/image/upload/v1783517638/493636809176561658.jpg"
  }
];

export default function App() {
  const [activeCardIndex, setActiveCardIndex] = useState<number | null>(null);

  const handleCardClick = (index: number) => {
    const data = clientData[index];
    setActiveCardIndex(index);

    const featuredImage = document.querySelector(".featured-image") as HTMLImageElement | null;
    const featuredQuote = document.querySelector(".featured-quote");
    const featuredName = document.querySelector(".featured-name");
    const featuredRole = document.querySelector(".featured-role");
    const featuredAvatar = document.querySelector(".featured-avatar");

    if (!featuredImage || !featuredQuote || !featuredName || !featuredRole || !featuredAvatar) return;

    const cards = document.querySelectorAll(".review-card");
    cards.forEach((c, i) => {
      if (i === index) {
        gsap.to(c, {
          scale: 1.03,
          borderColor: "#2D3748",
          boxShadow: "0 12px 40px rgba(26,32,44,0.18)",
          duration: 0.35,
          ease: "back.out(1.5)"
        });
      } else {
        gsap.to(c, {
          scale: 1,
          borderColor: "#E2E8EF",
          boxShadow: "0 4px 24px rgba(26,32,44,0.07)",
          duration: 0.3,
          ease: "power2.out"
        });
      }
    });

    const tl = gsap.timeline();

    tl.to(featuredImage, {
      scale: 1.08,
      opacity: 0,
      duration: 0.4,
      ease: "power3.in"
    })
    .to([featuredQuote, featuredName, featuredRole], {
      opacity: 0,
      y: 20,
      duration: 0.3,
      stagger: 0.05,
      ease: "power2.in"
    }, "-=0.3")
    .call(() => {
      featuredImage.src = data.image;
      featuredName.textContent = data.name;
      featuredRole.textContent = data.role;
      featuredQuote.textContent = `"${data.quote}"`;
      
      const initials = data.name.split(" ").map(n => n[0]).join("");
      featuredAvatar.textContent = initials;
    })
    .fromTo(featuredImage, 
      { scale: 1.08, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.7, ease: "power3.out" }
    )
    .fromTo([featuredQuote, featuredName, featuredRole], 
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out"
      }, 
      "-=0.4"
    )
    .fromTo(featuredAvatar, 
      { scale: 0, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.4,
        ease: "back.out(2)"
      }, 
      "-=0.3"
    );
  };

  const [selectedProperty, setSelectedProperty] = useState<PropertyItem>(propertyData[0]);

  const openPropertyModal = (data: PropertyItem) => {
    setSelectedProperty(data);

    const overlay = document.querySelector(".modal-overlay") as HTMLElement | null;
    const container = document.querySelector(".modal-container") as HTMLElement | null;
    const modalImage = document.querySelector(".modal-main-image") as HTMLImageElement | null;
    const modalTitle = document.querySelector(".modal-title") as HTMLElement | null;
    const modalLocation = document.querySelector(".modal-location") as HTMLElement | null;
    const modalPrice = document.querySelector(".badge-price") as HTMLElement | null;
    const modalTag = document.querySelector(".modal-tag") as HTMLElement | null;
    const modalDesc = document.querySelector(".modal-description") as HTMLElement | null;
    const modalBeds = document.querySelectorAll(".modal-stats-row .stat-num")[0] as HTMLElement | null;
    const modalBaths = document.querySelectorAll(".modal-stats-row .stat-num")[1] as HTMLElement | null;
    const modalArea = document.querySelectorAll(".modal-stats-row .stat-num")[2] as HTMLElement | null;

    if (!overlay || !container || !modalImage || !modalTitle || !modalLocation || !modalPrice || !modalTag || !modalDesc || !modalBeds || !modalBaths || !modalArea) return;

    // Populate modal data
    modalImage.src = data.image;
    modalTitle.textContent = data.title;
    modalLocation.textContent = "📍 " + data.location;
    modalPrice.textContent = data.price;
    modalTag.textContent = data.type;
    modalDesc.textContent = data.description;
    modalBeds.textContent = String(data.beds);
    modalBaths.textContent = String(data.baths);
    modalArea.textContent = String(data.area);

    // Feature tags
    const featuresContainer = document.querySelector(".modal-features");
    if (featuresContainer) {
      featuresContainer.innerHTML = data.features
        .map(f => `<span class="feature-tag">${f}</span>`)
        .join("");
    }

    // Make overlay visible
    overlay.style.pointerEvents = "all";

    // GSAP OPEN ANIMATION TIMELINE
    const openTl = gsap.timeline();

    // 1. Overlay fade in
    openTl.to(overlay, {
      opacity: 1,
      duration: 0.4,
      ease: "power2.out"
    })

    // 2. Container scale up + slide from bottom
    .fromTo(container,
      { scale: 0.82, opacity: 0, y: 60 },
      { scale: 1, opacity: 1, y: 0, duration: 0.6, ease: "back.out(1.3)" },
      "-=0.2"
    )

    // 3. Image side — slide in from left
    .fromTo(".modal-image-side", 
      { x: -40, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
      "-=0.3"
    )

    // 4. Image zoom-in subtle Ken Burns
    .fromTo(".modal-main-image", 
      { scale: 1.1 },
      { scale: 1, duration: 0.9, ease: "power2.out" },
      "-=0.5"
    )

    // 5. Details side — stagger elements
    .fromTo([
      ".modal-tag",
      ".modal-title",
      ".modal-location",
      ".modal-stats-row",
      ".modal-description",
      ".modal-features",
      ".modal-cta"
    ], 
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "power3.out"
      },
      "-=0.4"
    )

    // 6. Stats numbers count up
    .fromTo(".modal-stats-row .stat-num", 
      { textContent: "0" },
      {
        textContent: (index) => {
          if (index === 0) return String(data.beds);
          if (index === 1) return String(data.baths);
          return String(data.area);
        },
        duration: 1,
        snap: { textContent: 1 },
        ease: "power2.out",
        stagger: 0.1
      },
      "-=0.6"
    )

    // 7. Close button pop in
    .fromTo(".modal-close", 
      { scale: 0, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.4,
        ease: "back.out(2)"
      },
      "-=0.8"
    );
  };

  const closePropertyModal = () => {
    const overlay = document.querySelector(".modal-overlay") as HTMLElement | null;
    const container = document.querySelector(".modal-container") as HTMLElement | null;

    if (!overlay || !container) return;

    const closeTl = gsap.timeline({
      onComplete: () => {
        overlay.style.pointerEvents = "none";
      }
    });

    closeTl
      .to(container, {
        scale: 0.9,
        opacity: 0,
        y: 30,
        duration: 0.35,
        ease: "power3.in"
      })
      .to(overlay, {
        opacity: 0,
        duration: 0.25,
        ease: "power2.in"
      }, "-=0.15");
  };

  const handleInputFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    gsap.to(e.currentTarget, {
      scale: 1.01,
      duration: 0.2,
      ease: "power2.out"
    });
  };

  const handleInputBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    gsap.to(e.currentTarget, {
      scale: 1,
      duration: 0.2,
      ease: "power2.out"
    });
  };

  const handleButtonMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    gsap.to(e.currentTarget, {
      scale: 1.02,
      backgroundColor: "#2D3748",
      duration: 0.25,
      ease: "power2.out"
    });
  };

  const handleButtonMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    gsap.to(e.currentTarget, {
      scale: 1,
      backgroundColor: "#1A202C",
      duration: 0.25,
      ease: "power2.out"
    });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const wrapper = document.querySelector(".form-fields-wrapper") as HTMLElement | null;
    const card = document.querySelector(".contact-form-card") as HTMLElement | null;
    const successMsg = document.querySelector(".success-message") as HTMLElement | null;

    if (!wrapper || !card || !successMsg) return;

    const successTl = gsap.timeline();

    successTl
      .to(wrapper, {
        opacity: 0,
        y: -20,
        duration: 0.4,
        ease: "power3.in",
        onComplete: () => {
          wrapper.style.display = "none";
          successMsg.style.display = "block";
        }
      })
      .to(card, {
        height: "auto",
        duration: 0.3,
        ease: "power2.out"
      })
      .fromTo(successMsg,
        { opacity: 0, scale: 0.8, y: 20 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.6,
          ease: "back.out(1.5)"
        }
      );
  };

  useEffect(() => {
    // 5. BACKGROUND IMAGE: Subtle Ken Burns: slight scale from 1.05 -> 1 (duration: 2s, starts immediately)
    gsap.fromTo(
      ".hero-bg-image",
      { scale: 1.05 },
      { scale: 1, duration: 2, ease: "power1.out" }
    );

    const tl = gsap.timeline();

    // 1. NAVBAR: Slides down from y: -60 -> y: 0, opacity: 0 -> 1 (duration: 0.8s, ease: "power3.out")
    tl.fromTo(
      ".navbar",
      { y: -60, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
      0.1
    );

    // Each nav item staggers in with 0.08s delay
    tl.fromTo(
      ".navbar-item",
      { opacity: 0, y: -12 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.08 },
      "-=0.5"
    );

    // 2. HERO HEADLINE: Clip/mask reveal from bottom (translateY: 100% -> 0), opacity: 0 -> 1
    // Stagger each line: 0.15s apart, duration: 1s, ease: "power4.out"
    // Start after navbar: delay 0.4s (navbar ends around 0.9s, so starting at 1.3s is perfect)
    tl.fromTo(
      ".clip-reveal-line",
      { y: "100%", opacity: 0 },
      { y: "0%", opacity: 1, duration: 1, ease: "power4.out", stagger: 0.15 },
      1.3
    );

    // 3. RIGHT DESCRIPTION TEXT: Fade in + slight y movement (y: 30 -> 0), opacity: 0 -> 1
    // duration: 0.9s, ease: "power2.out"
    // Start: after headline line 1 appears (headline starts at 1.3s, so starting at 1.45s is perfect)
    tl.fromTo(
      ".hero-desc",
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: "power2.out" },
      1.45
    );

    // 4. BUTTON "Book a call": Scale from 0.85 -> 1 + opacity 0 -> 1
    // duration: 0.6s, ease: "back.out(1.7)", appears last in sequence
    tl.fromTo(
      ".hero-button",
      { scale: 0.85, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(1.7)" },
      "-=0.3"
    );

    // Single robust GSAP timeline for the entire landmark projects section
    const projectsTl = gsap.timeline({ paused: true });

    // 1. Section Header Label
    projectsTl.fromTo(".section-label", 
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
    );

    // 2. Headline — line by line reveal
    projectsTl.fromTo(".section-headline .line", 
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power4.out" },
      "-=0.4"
    );

    // 3. Cards — stagger slide up
    projectsTl.fromTo(".project-card", 
      { opacity: 0, y: 80 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out" },
      "-=0.5"
    );

    // 4. Marquee bottom strip — fade in
    projectsTl.fromTo(".marquee-strip", 
      { opacity: 0 },
      { opacity: 1, duration: 0.8, ease: "power2.out" },
      "-=0.4"
    );

    // IntersectionObserver to trigger the timeline beautifully in all environments (including iframes)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            projectsTl.play();
            observer.disconnect();
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: "0px 0px -50px 0px"
      }
    );

    const target = document.querySelector(".projects-section");
    if (target) {
      observer.observe(target);
    }

    // Fallback Timer: Ensure visibility if scroll is not triggered or blocked in sandbox iframe
    const fallbackTimer = setTimeout(() => {
      if (projectsTl.progress() === 0) {
        projectsTl.play();
      }
    }, 800);

    // --- Trusted Real Estate Experts Section Animations ---
    const trustedTl = gsap.timeline({ paused: true });

    // 2. HEADLINE LINE 1 — slide down from top + fade
    trustedTl.fromTo(".trusted-headline .line-1", 
      { opacity: 0, y: -40 },
      { opacity: 1, y: 0, duration: 1, ease: "power4.out" }
    )
    // 4. FLOATING STATS CARD — slide in from right
    .fromTo(".stats-card", 
      { opacity: 0, x: 80, scale: 0.9 },
      { opacity: 1, x: 0, scale: 1, duration: 0.9, ease: "back.out(1.4)" },
      "-=0.4"
    )
    // 5. BOTTOM STAT 1 — slide up
    .fromTo(".stat-block-1", 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
      "-=0.5"
    )
    // 6. DIVIDER — scale from 0 height
    .fromTo(".stat-divider", 
      { opacity: 0, scaleY: 0 },
      { opacity: 1, scaleY: 1, transformOrigin: "top center", duration: 0.6, ease: "power2.out" },
      "-=0.6"
    )
    // 7. BOTTOM STAT 2 — slide up with slight delay
    .fromTo(".stat-block-2", 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
      "-=0.5"
    );

    // 1. BACKGROUND IMAGE — subtle Ken Burns scale
    gsap.fromTo(".trusted-bg-image", 
      { scale: 1.06 },
      {
        scale: 1,
        duration: 1.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".trusted-section",
          start: "top bottom",
          once: true
        }
      }
    );

    // Setup counter function
    let countersStarted = false;
    const startCounters = () => {
      if (countersStarted) return;
      countersStarted = true;

      const el1 = document.querySelector(".counter-1");
      const el2 = document.querySelector(".counter-2");
      const el3 = document.querySelector(".counter-3");

      if (el1) {
        gsap.fromTo({ val: 0 }, { val: 0 }, {
          val: 938,
          duration: 2,
          ease: "power2.out",
          onUpdate: function() {
            el1.textContent = Math.ceil(this.targets()[0].val) + "K+";
          }
        });
      }

      if (el2) {
        gsap.fromTo({ val: 0 }, { val: 0 }, {
          val: 185,
          duration: 2,
          ease: "power2.out",
          onUpdate: function() {
            el2.textContent = Math.ceil(this.targets()[0].val) + "M+";
          }
        });
      }

      if (el3) {
        gsap.fromTo({ val: 0 }, { val: 0 }, {
          val: 343.83,
          duration: 2,
          ease: "power2.out",
          onUpdate: function() {
            el3.textContent = "$" + this.targets()[0].val.toFixed(2) + "k";
          }
        });
      }
    };

    // Trigger the master timeline and counters
    ScrollTrigger.create({
      trigger: ".trusted-section",
      start: "top 75%",
      once: true,
      onEnter: () => {
        trustedTl.play();
        startCounters();
      }
    });

    // Observer for iframe compatibility
    const trustedObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            trustedTl.play();
            startCounters();
            trustedObserver.disconnect();
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: "0px 0px -50px 0px"
      }
    );

    const trustedTarget = document.querySelector(".trusted-section");
    if (trustedTarget) {
      trustedObserver.observe(trustedTarget);
    }

    // Fallback Timer to guarantee rendering
    const trustedFallback = setTimeout(() => {
      if (trustedTl.progress() === 0) {
        trustedTl.play();
        startCounters();
      }
    }, 1500);

    // --- Property Insights Section Animations ---
    const tlInsights = gsap.timeline({ paused: true });

    // 1. TOP LABEL — fade in + slide down
    tlInsights.fromTo(".insights-label", 
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
    )
    // 2. CENTER PARAGRAPH — fade in word by word feel
    .fromTo(".insights-paragraph", 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" },
      "-=0.3"
    )
    // 3. LEFT IMAGE CARD — slide in from left
    .fromTo(".property-image-card", 
      { opacity: 0, x: -80, scale: 0.96 },
      { opacity: 1, x: 0, scale: 1, duration: 1.1, ease: "power4.out" },
      "-=0.5"
    )
    // 4. AVATAR GROUP on card — stagger pop in
    .fromTo(".avatar-item", 
      { opacity: 0, scale: 0 },
      { opacity: 1, scale: 1, duration: 0.4, stagger: 0.08, ease: "back.out(2)" },
      "-=0.6"
    )
    // 5. BOTTOM TEXT OVERLAY on card — slide up
    .fromTo(".property-overlay-text", 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
      "-=0.4"
    )
    // 6. RIGHT CARDS — stagger slide in from right
    .fromTo(".info-card", 
      { opacity: 0, x: 60, y: 20 },
      { opacity: 1, x: 0, y: 0, duration: 0.8, stagger: 0.18, ease: "power3.out" },
      "-=0.8"
    )
    // 7. CARD BULLETS — stagger reveal per card
    .fromTo(".info-card .bullet-item", 
      { opacity: 0, x: 20 },
      { opacity: 1, x: 0, duration: 0.5, stagger: 0.07, ease: "power2.out" },
      "-=0.5"
    );

    // 9. IMAGE CARD — subtle parallax on scroll
    gsap.to(".property-image-card-img", {
      y: -40,
      ease: "none",
      scrollTrigger: {
        trigger: ".insights-section",
        start: "top bottom",
        end: "bottom top",
        scrub: 1.5
      }
    });

    // Create ScrollTrigger to play tlInsights
    ScrollTrigger.create({
      trigger: ".insights-section",
      start: "top 75%",
      once: true,
      onEnter: () => {
        tlInsights.play();
      }
    });

    // Observer for iframe compatibility
    const insightsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            tlInsights.play();
            insightsObserver.disconnect();
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: "0px 0px -50px 0px"
      }
    );

    const insightsTarget = document.querySelector(".insights-section");
    if (insightsTarget) {
      insightsObserver.observe(insightsTarget);
    }

    // Fallback Timer to guarantee rendering
    const insightsFallback = setTimeout(() => {
      if (tlInsights.progress() === 0) {
        tlInsights.play();
      }
    }, 2000);

    // --- Testimonials Section Animations ---
    const tlTestimonials = gsap.timeline({ paused: true });

    // 1. Label fade in
    tlTestimonials.fromTo(".testimonials-label", 
      { opacity: 0, y: -15 },
      { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }
    )
    // 2. Headline elegant reveal
    .fromTo(".testimonials-headline", 
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.9, ease: "power4.out" },
      "-=0.2"
    )
    // 3. Featured image card — slide from left
    .fromTo(".featured-client-card", 
      { opacity: 0, x: -80, scale: 0.95 },
      { opacity: 1, x: 0, scale: 1, duration: 1.1, ease: "power4.out" },
      "-=0.4"
    )
    // 4. Review cards — stagger from right
    .fromTo(".review-card", 
      { opacity: 0, x: 60, y: 20 },
      { opacity: 1, x: 0, y: 0, duration: 0.7, stagger: 0.15, ease: "power3.out" },
      "-=0.7"
    )
    // 5. Stars animate — scale pop
    .fromTo(".star-rating", 
      { opacity: 0, scale: 0 },
      { opacity: 1, scale: 1, duration: 0.4, stagger: 0.1, ease: "back.out(2)" },
      "-=0.5"
    );

    // Create ScrollTrigger to play tlTestimonials
    ScrollTrigger.create({
      trigger: ".testimonials-section",
      start: "top 75%",
      once: true,
      onEnter: () => {
        tlTestimonials.play();
      }
    });

    // Observer for iframe compatibility
    const testimonialsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            tlTestimonials.play();
            testimonialsObserver.disconnect();
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: "0px 0px -50px 0px"
      }
    );

    const testimonialsTarget = document.querySelector(".testimonials-section");
    if (testimonialsTarget) {
      testimonialsObserver.observe(testimonialsTarget);
    }

    // Fallback Timer to guarantee rendering
    const testimonialsFallback = setTimeout(() => {
      if (tlTestimonials.progress() === 0) {
        tlTestimonials.play();
      }
    }, 2500);

    // --- Featured Property & Journal Section Animations ---
    const tlFeatured = gsap.timeline({ paused: true });
    tlFeatured.fromTo(".featured-section-header", 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }
    )
    .fromTo(".featured-card-large", 
      { opacity: 0, x: -60, scale: 0.97 },
      { opacity: 1, x: 0, scale: 1, duration: 1, ease: "power4.out" },
      "-=0.4"
    )
    .fromTo(".featured-card-small", 
      { opacity: 0, y: 40, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.12, ease: "power3.out" },
      "-=0.7"
    );

    ScrollTrigger.create({
      trigger: ".featured-property-section",
      start: "top 78%",
      once: true,
      onEnter: () => tlFeatured.play()
    });

    const featuredObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            tlFeatured.play();
            featuredObserver.disconnect();
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -50px 0px" }
    );
    const featuredTarget = document.querySelector(".featured-property-section");
    if (featuredTarget) {
      featuredObserver.observe(featuredTarget);
    }
    const featuredFallback = setTimeout(() => {
      if (tlFeatured.progress() === 0) {
        tlFeatured.play();
      }
    }, 3000);

    // Journal timeline
    const tlJournal = gsap.timeline({ paused: true });
    tlJournal.fromTo(".journal-section-header", 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }
    )
    .fromTo(".article-card", 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.7, stagger: 0.14, ease: "power3.out" },
      "-=0.4"
    );

    ScrollTrigger.create({
      trigger: ".journal-section",
      start: "top 78%",
      once: true,
      onEnter: () => tlJournal.play()
    });

    const journalObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            tlJournal.play();
            journalObserver.disconnect();
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -50px 0px" }
    );
    const journalTarget = document.querySelector(".journal-section");
    if (journalTarget) {
      journalObserver.observe(journalTarget);
    }
    const journalFallback = setTimeout(() => {
      if (tlJournal.progress() === 0) {
        tlJournal.play();
      }
    }, 3500);

    // --- Contact Section Animations ---
    const tlContact = gsap.timeline({ paused: true });

    // 1. BACKGROUND IMAGE — Ken Burns zoom out
    gsap.fromTo(".contact-bg-image",
      { scale: 1.08 },
      {
        scale: 1,
        duration: 1.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".contact-section",
          start: "top bottom",
          once: true
        }
      }
    );

    // 2. LEFT HEADLINE — slide in from left
    tlContact.fromTo(".contact-headline", 
      { opacity: 0, x: -60 },
      { opacity: 1, x: 0, duration: 1, ease: "power4.out" }
    )
    // 3. LEFT SUBTEXT — fade up
    .fromTo(".contact-subtext", 
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, 
      "-=0.6"
    )
    // 4. FORM CARD — slide in from right + scale up
    .fromTo(".contact-form-card",
      {
        opacity: 0,
        x: 80,
        scale: 0.94,
        rotateY: 5
      },
      {
        opacity: 1,
        x: 0,
        scale: 1,
        rotateY: 0,
        duration: 1,
        ease: "power4.out"
      },
      "-=0.7"
    )
    // 5. CARD TITLE — fade up
    .fromTo(".contact-card-title", 
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, 
      "-=0.5"
    )
    // 6. FORM FIELDS — stagger slide up
    .fromTo(".form-field-group", 
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.12, ease: "power3.out" }, 
      "-=0.4"
    )
    // 7. SUBMIT BUTTON — scale pop
    .fromTo(".submit-btn", 
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.7)" }, 
      "-=0.2"
    );

    ScrollTrigger.create({
      trigger: ".contact-section",
      start: "top 75%",
      once: true,
      onEnter: () => tlContact.play()
    });

    const contactObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            tlContact.play();
            contactObserver.disconnect();
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -50px 0px" }
    );
    const contactTarget = document.querySelector(".contact-section");
    if (contactTarget) {
      contactObserver.observe(contactTarget);
    }
    const contactFallback = setTimeout(() => {
      if (tlContact.progress() === 0) {
        tlContact.play();
      }
    }, 4000);

    // 8. PARALLAX on scroll — image moves slower than scroll
    gsap.to(".contact-bg-image", {
      scrollTrigger: {
        trigger: ".contact-section",
        start: "top bottom",
        end: "bottom top",
        scrub: 1.5
      },
      y: -60,
      ease: "none"
    });

    // Hover effects on cards
    const featuredCardLarge = document.querySelector(".featured-card-large");
    if (featuredCardLarge) {
      const img = featuredCardLarge.querySelector("img");
      featuredCardLarge.addEventListener("mouseenter", () => {
        if (img) gsap.to(img, { scale: 1.04, duration: 0.5, ease: "power2.out" });
      });
      featuredCardLarge.addEventListener("mouseleave", () => {
        if (img) gsap.to(img, { scale: 1, duration: 0.5, ease: "power2.out" });
      });
    }

    document.querySelectorAll(".featured-card-small, .article-card").forEach(card => {
      const img = card.querySelector("img");
      card.addEventListener("mouseenter", () => {
        if (img) gsap.to(img, { scale: 1.06, duration: 0.5, ease: "power2.out" });
        gsap.to(card, { y: -5, duration: 0.3, ease: "power2.out" });
      });
      card.addEventListener("mouseleave", () => {
        if (img) gsap.to(img, { scale: 1, duration: 0.5, ease: "power2.out" });
        gsap.to(card, { y: 0, duration: 0.3, ease: "power2.out" });
      });
    });

    // --- FAQ Section Entrance Animations ---
    const tlFaq = gsap.timeline({ paused: true });
    tlFaq
    .fromTo(".faq-label", 
      { opacity: 0, y: -15 },
      { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }
    )
    .fromTo(".faq-headline", 
      { opacity: 0, y: 35 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power4.out" }, 
      "-=0.2"
    )
    .fromTo(".faq-subtext", 
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, 
      "-=0.4"
    )
    .fromTo(".faq-item", 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: "power3.out" }, 
      "-=0.3"
    );

    ScrollTrigger.create({
      trigger: ".faq-section",
      start: "top 78%",
      once: true,
      onEnter: () => tlFaq.play()
    });

    const faqObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            tlFaq.play();
            faqObserver.disconnect();
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -50px 0px" }
    );
    const faqTarget = document.querySelector(".faq-section");
    if (faqTarget) {
      faqObserver.observe(faqTarget);
    }
    const faqFallback = setTimeout(() => {
      if (tlFaq.progress() === 0) {
        tlFaq.play();
      }
    }, 4500);

    // --- FAQ Accordion Logic with GSAP ---
    const faqItems = document.querySelectorAll(".faq-item");
    const faqCleanups: (() => void)[] = [];

    faqItems.forEach((item, index) => {
      const question = item.querySelector(".faq-question");
      const answer = item.querySelector(".faq-answer");
      const toggleBtn = item.querySelector(".faq-toggle");
      const toggleIcon = item.querySelector(".faq-icon");

      if (!question || !answer || !toggleBtn || !toggleIcon) return;

      // Set first item open by default
      if (index === 0) {
        gsap.set(answer, { height: "auto", opacity: 1 });
        toggleIcon.textContent = "−";
        item.classList.add("active");
      } else {
        gsap.set(answer, { height: 0, opacity: 0 });
      }

      const onQuestionClick = () => {
        const isOpen = item.classList.contains("active");

        // Close ALL items first
        faqItems.forEach((otherItem) => {
          if (otherItem !== item) {
            const otherAnswer = otherItem.querySelector(".faq-answer");
            const otherIcon = otherItem.querySelector(".faq-icon");

            if (otherAnswer && otherIcon) {
              gsap.to(otherAnswer, {
                height: 0,
                opacity: 0,
                duration: 0.4,
                ease: "power3.inOut"
              });
              const otherToggleBtn = otherItem.querySelector(".faq-toggle");
              if (otherToggleBtn) {
                gsap.to(otherToggleBtn, {
                  backgroundColor: "#1A202C",
                  duration: 0.2
                });
              }
              otherIcon.textContent = "+";
              otherItem.classList.remove("active");
            }
          }
        });

        if (!isOpen) {
          // OPEN clicked item
          item.classList.add("active");
          toggleIcon.textContent = "−";

          // Animate answer open
          gsap.set(answer, { height: "auto", opacity: 1 });
          const fullHeight = (answer as HTMLElement).offsetHeight;
          gsap.set(answer, { height: 0, opacity: 0 });

          gsap.timeline()
            .to(answer, {
              height: fullHeight,
              duration: 0.45,
              ease: "power3.out"
            })
            .to(answer, {
              opacity: 1,
              duration: 0.25,
              ease: "power2.out"
            }, "-=0.2");

          // Toggle button animation
          gsap.to(toggleBtn, {
            rotation: 0,
            scale: 1.08,
            duration: 0.3,
            ease: "back.out(2)",
            yoyo: true,
            repeat: 1
          });

          // Question text slight shift
          const qText = question.querySelector(".faq-question-text");
          if (qText) {
            gsap.to(qText, {
              x: 4,
              duration: 0.3,
              ease: "power2.out"
            });
          }

        } else {
          // CLOSE clicked item
          item.classList.remove("active");
          toggleIcon.textContent = "+";

          gsap.to(answer, {
            height: 0,
            opacity: 0,
            duration: 0.4,
            ease: "power3.inOut"
          });

          const qText = question.querySelector(".faq-question-text");
          if (qText) {
            gsap.to(qText, {
              x: 0,
              duration: 0.3,
              ease: "power2.out"
            });
          }
        }
      };

      const onQuestionMouseEnter = () => {
        if (!item.classList.contains("active")) {
          const qText = question.querySelector(".faq-question-text");
          if (qText) {
            gsap.to(qText, {
              x: 4,
              color: "#2D3748",
              duration: 0.25,
              ease: "power2.out"
            });
          }
        }
      };

      const onQuestionMouseLeave = () => {
        if (!item.classList.contains("active")) {
          const qText = question.querySelector(".faq-question-text");
          if (qText) {
            gsap.to(qText, {
              x: 0,
              color: "#1A202C",
              duration: 0.25,
              ease: "power2.out"
            });
          }
        }
      };

      question.addEventListener("click", onQuestionClick);
      question.addEventListener("mouseenter", onQuestionMouseEnter);
      question.addEventListener("mouseleave", onQuestionMouseLeave);

      faqCleanups.push(() => {
        question.removeEventListener("click", onQuestionClick);
        question.removeEventListener("mouseenter", onQuestionMouseEnter);
        question.removeEventListener("mouseleave", onQuestionMouseLeave);
      });
    });

    // --- Footer Entrance Animations ---
    const tlFooter = gsap.timeline({ paused: true });
    tlFooter
    // Brand name reveal
    .fromTo(".footer-brand", 
      { opacity: 0, x: -40 },
      { opacity: 1, x: 0, duration: 0.8, ease: "power4.out" }
    )
    // Social icons stagger pop
    .fromTo(".social-icon", 
      { opacity: 0, scale: 0 },
      { opacity: 1, scale: 1, duration: 0.4, stagger: 0.08, ease: "back.out(2)" },
      "-=0.4"
    )
    // Nav links stagger
    .fromTo(".footer-nav-link", 
      { opacity: 0, y: -15 },
      { opacity: 1, y: 0, duration: 0.4, stagger: 0.1, ease: "power3.out" },
      "-=0.5"
    )
    // Footer image reveal — wipe from left
    .fromTo(".footer-image-container", 
      { clipPath: "inset(0 100% 0 0)" },
      { clipPath: "inset(0 0% 0 0)", duration: 1.2, ease: "power4.inOut" },
      "-=0.3"
    )
    // Image Ken Burns
    .fromTo(".footer-bg-image", 
      { scale: 1.1 },
      { scale: 1, duration: 1.8, ease: "power2.out" },
      "-=1.2"
    )
    // Copyright bar slide up
    .fromTo(".footer-copyright-bar", 
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
      "-=0.6"
    );

    ScrollTrigger.create({
      trigger: ".footer-section",
      start: "top 85%",
      once: true,
      onEnter: () => tlFooter.play()
    });

    const footerObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            tlFooter.play();
            footerObserver.disconnect();
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -50px 0px" }
    );
    const footerTarget = document.querySelector(".footer-section");
    if (footerTarget) {
      footerObserver.observe(footerTarget);
    }
    const footerFallback = setTimeout(() => {
      if (tlFooter.progress() === 0) {
        tlFooter.play();
      }
    }, 5000);

    // Footer nav hover
    const footerNavCleanups: (() => void)[] = [];
    document.querySelectorAll(".footer-nav-link").forEach(link => {
      const enter = () => {
        gsap.to(link, {
          color: "#F7F8FA",
          y: -2,
          duration: 0.2,
          ease: "power2.out"
        });
      };
      const leave = () => {
        gsap.to(link, {
          color: "rgba(247,248,250,0.6)",
          y: 0,
          duration: 0.2,
          ease: "power2.out"
        });
      };
      link.addEventListener("mouseenter", enter);
      link.addEventListener("mouseleave", leave);
      footerNavCleanups.push(() => {
        link.removeEventListener("mouseenter", enter);
        link.removeEventListener("mouseleave", leave);
      });
    });

    // Social icon hover
    const socialIconCleanups: (() => void)[] = [];
    document.querySelectorAll(".social-icon").forEach(icon => {
      const enter = () => {
        gsap.to(icon, {
          scale: 1.15,
          borderColor: "rgba(255,255,255,0.6)",
          duration: 0.25,
          ease: "back.out(2)"
        });
      };
      const leave = () => {
        gsap.to(icon, {
          scale: 1,
          borderColor: "rgba(255,255,255,0.2)",
          duration: 0.25,
          ease: "power2.out"
        });
      };
      icon.addEventListener("mouseenter", enter);
      icon.addEventListener("mouseleave", leave);
      socialIconCleanups.push(() => {
        icon.removeEventListener("mouseenter", enter);
        icon.removeEventListener("mouseleave", leave);
      });
    });

    // Footer image parallax on scroll
    gsap.to(".footer-bg-image", {
      scrollTrigger: {
        trigger: ".footer-section",
        start: "top bottom",
        end: "bottom top",
        scrub: 1.5
      },
      y: -50,
      ease: "none"
    });

    // Keyboard handlers
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closePropertyModal();
      }
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      observer.disconnect();
      trustedObserver.disconnect();
      insightsObserver.disconnect();
      testimonialsObserver.disconnect();
      featuredObserver.disconnect();
      journalObserver.disconnect();
      contactObserver.disconnect();
      faqObserver.disconnect();
      footerObserver.disconnect();
      document.removeEventListener("keydown", handleKeyDown);
      faqCleanups.forEach(cb => cb());
      footerNavCleanups.forEach(cb => cb());
      socialIconCleanups.forEach(cb => cb());
      clearTimeout(fallbackTimer);
      clearTimeout(trustedFallback);
      clearTimeout(insightsFallback);
      clearTimeout(testimonialsFallback);
      clearTimeout(featuredFallback);
      clearTimeout(journalFallback);
      clearTimeout(contactFallback);
      clearTimeout(faqFallback);
      clearTimeout(footerFallback);
    };
  }, []);

  return (
    <div className="w-full bg-[#F7F8FA] min-h-screen">
      <div id="horizon-hero" className="relative w-full aspect-[1412/1001] min-h-[550px] sm:min-h-[580px] lg:min-h-0 overflow-hidden font-sans bg-white">
        {/* Background Image Layer (No dark overlay to keep it clean and visible like the reference) */}
        <div
          className="hero-bg-image absolute bottom-0 left-0 right-0 h-[220px] sm:h-[300px] lg:h-full w-full bg-cover bg-no-repeat z-0"
          style={{
            backgroundImage: `url('https://res.cloudinary.com/dhkyla1rv/image/upload/v1783416631/Luxury_villa_with_sports_car_202607071105_2.jpg')`,
            backgroundPosition: "center",
          }}
        />

        {/* Navbar — Sit elegantly on top of the hero */}
        <header className="navbar fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-neutral-100/50 px-6 lg:px-[80px] py-4 flex items-center justify-between">
          {/* Left: Logo text — HORIZON ESTATE */}
          <div className="navbar-item flex items-center select-none cursor-pointer">
            <div className="font-display font-extrabold leading-none text-[11px] tracking-wider text-neutral-900 uppercase">
              <div className="tracking-[0.15em]">HORIZON</div>
              <div className="text-neutral-500 font-bold mt-0.5 tracking-[0.25em]">ESTATE</div>
            </div>
          </div>

          {/* Center: Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-9 text-[13px] font-medium text-neutral-600 select-none">
            <a
              href="#properties"
              className="navbar-item hover:text-neutral-950 transition-colors duration-200 flex items-center gap-1 group"
            >
              Properties{" "}
              <ChevronDown className="w-3.5 h-3.5 text-neutral-400 group-hover:text-neutral-900 transition-colors" />
            </a>
            <a
              href="#mortgage"
              className="navbar-item hover:text-neutral-950 transition-colors duration-200 flex items-center"
            >
              Mortgage
              <span className="bg-neutral-900 text-white text-[9px] px-2 py-0.5 rounded-full font-sans uppercase font-extrabold tracking-wider ml-1.5 transform scale-90">
                New
              </span>
            </a>
            <a
              href="#company"
              className="navbar-item hover:text-neutral-950 transition-colors duration-200"
            >
              Company
            </a>
            <a
              href="#careers"
              className="navbar-item hover:text-neutral-950 transition-colors duration-200 flex items-center gap-1 group"
            >
              Careers{" "}
              <ChevronDown className="w-3.5 h-3.5 text-neutral-400 group-hover:text-neutral-900 transition-colors" />
            </a>
            <a
              href="#blog"
              className="navbar-item hover:text-neutral-950 transition-colors duration-200"
            >
              Blog
            </a>
          </nav>

          {/* Right: Outlined dark button — ⊕ Post a property */}
          <div className="navbar-item">
            <button className="border border-neutral-900 hover:bg-neutral-900 hover:text-white transition-all duration-300 text-[12px] font-semibold px-4.5 py-2 rounded-full flex items-center gap-1.5 cursor-pointer active:scale-95 shadow-sm">
              <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
              Post a property
            </button>
          </div>
        </header>

        {/* Hero Content — Overlaid on top of background image */}
        <main className="relative z-10 w-full h-full flex flex-col justify-start pt-[90px] md:pt-[110px] lg:pt-[130px] px-6 lg:px-[80px]">
          <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start mt-2 lg:mt-4">
            
            {/* Left Side: Headline & Book a Call Button */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[76px] font-display font-extrabold text-neutral-950 tracking-tight leading-[1.05] text-left select-none">
                <span className="clip-reveal-container">
                  <span className="clip-reveal-line">Find a place you</span>
                </span>
                <br />
                <span className="clip-reveal-container">
                  <span className="clip-reveal-line">will call home</span>
                </span>
              </h1>

              {/* Dark filled CTA button */}
              <div className="hero-button mt-8 lg:mt-10">
                <button className="bg-neutral-950 hover:bg-neutral-900 active:scale-95 text-white text-[13px] font-semibold tracking-wide px-7 py-3.5 rounded-[6px] transition-all duration-300 shadow-md cursor-pointer flex items-center gap-2">
                  Book a call
                </button>
              </div>
            </div>

            {/* Right Side: Description Text (Aligned vertically with top of headline) */}
            <div className="lg:col-span-5 flex lg:justify-end lg:pt-3">
              <p className="hero-desc max-w-sm text-sm sm:text-base lg:text-[15px] text-neutral-500 font-medium leading-relaxed tracking-normal text-left lg:text-left">
                With us you will find not just accommodation, but a place where your new life begins, full of coziness and possibilities.
              </p>
            </div>
            
          </div>
        </main>
      </div>

      {/* LANDMARK REAL ESTATE PROJECTS SECTION */}
      <section className="projects-section py-[100px] px-6 lg:px-[80px] bg-[#F7F8FA] relative w-full overflow-hidden border-t border-[#E2E8EF]">
        {/* TOP AREA — Two Column Header */}
        <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-6 mb-16">
          <div className="section-label font-sans font-bold text-[11px] uppercase tracking-[0.2em] text-[#4A5568] pt-3">
            NO. 01 — 003
          </div>
          <h2 className="section-headline text-3xl sm:text-[44px] md:text-[52px] lg:text-[56px] font-display font-extrabold text-[#1A202C] leading-[1.1] tracking-tight max-w-2xl text-left">
            <span className="block overflow-hidden">
              <span className="line block">We developed landmark</span>
            </span>
            <span className="block overflow-hidden">
              <span className="line block">real estate projects</span>
            </span>
          </h2>
        </div>

        {/* CARD GRID — 3 Cards Side by Side */}
        <div className="cards-grid w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          
          {/* CARD 1 — Dark Image Card */}
          <div 
            className="project-card relative h-[480px] rounded-[20px] p-8 flex flex-col justify-between overflow-hidden shadow-md group border border-[#1A202C]/20"
            style={{
              backgroundImage: `linear-gradient(to bottom, rgba(26, 32, 44, 0.5), rgba(26, 32, 44, 0.85)), url('https://res.cloudinary.com/dhkyla1rv/image/upload/v1783517628/1048986938332426667.jpg')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
            onMouseEnter={(e) => gsap.to(e.currentTarget, { y: -8, duration: 0.3, ease: "power2.out" })}
            onMouseLeave={(e) => gsap.to(e.currentTarget, { y: 0, duration: 0.3, ease: "power2.out" })}
          >
            <div>
              <div className="text-[12px] font-bold tracking-wider text-[#CBD2DA] uppercase mb-4">01</div>
              <div className="h-[1px] w-full bg-white/20" />
            </div>
            
            <div className="mt-auto pr-8">
              <h3 className="text-2xl sm:text-[28px] font-display font-extrabold text-[#F7F8FA] mb-4 leading-snug">
                What we do
              </h3>
              <p className="text-[14px] text-[#CBD2DA] leading-relaxed mb-6">
                We maintain this by ensuring transparency and professional conduct in every aspect.
              </p>
              <a href="#solutions" className="inline-flex items-center text-[13px] font-semibold text-[#E2E8EF] hover:underline transition-all">
                Our Solutions <span className="ml-1">→</span>
              </a>
            </div>

            {/* Bottom right corner arrow button */}
            <div className="absolute bottom-6 right-6 w-11 h-11 rounded-full bg-[#F7F8FA] text-[#1A202C] flex items-center justify-center transition-all duration-300 group-hover:bg-[#E2E8EF] group-hover:text-[#1A202C] shadow-sm z-20">
              <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
            </div>
          </div>

          {/* CARD 2 — Dark Image Card */}
          <div 
            className="project-card relative h-[480px] rounded-[20px] p-8 flex flex-col justify-between overflow-hidden shadow-md group border border-[#1A202C]/20"
            style={{
              backgroundImage: `linear-gradient(to bottom, rgba(26, 32, 44, 0.5), rgba(26, 32, 44, 0.85)), url('https://res.cloudinary.com/dhkyla1rv/image/upload/v1783517632/da99e49077a9c7ef8587f2b4c689b0fe.jpg')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
            onMouseEnter={(e) => gsap.to(e.currentTarget, { y: -8, duration: 0.3, ease: "power2.out" })}
            onMouseLeave={(e) => gsap.to(e.currentTarget, { y: 0, duration: 0.3, ease: "power2.out" })}
          >
            <div>
              <div className="text-[12px] font-bold tracking-wider text-[#CBD2DA] uppercase mb-4">02</div>
              <div className="h-[1px] w-full bg-white/20" />
            </div>
            
            <div className="mt-auto pr-8">
              <h3 className="text-2xl sm:text-[28px] font-display font-extrabold text-[#F7F8FA] mb-4 leading-snug">
                Our impact
              </h3>
              <p className="text-[14px] text-[#CBD2DA] leading-relaxed mb-6">
                We work with both investors and developers to create landmarks that make an impact.
              </p>
              <a href="#projects" className="inline-flex items-center text-[13px] font-semibold text-[#E2E8EF] hover:underline transition-all">
                See Projects <span className="ml-1">→</span>
              </a>
            </div>

            {/* Bottom right corner arrow button */}
            <div className="absolute bottom-6 right-6 w-11 h-11 rounded-full bg-[#F7F8FA] text-[#1A202C] flex items-center justify-center transition-all duration-300 group-hover:bg-[#E2E8EF] group-hover:text-[#1A202C] shadow-sm z-20">
              <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
            </div>
          </div>

          {/* CARD 3 — Dark Image Card */}
          <div 
            className="project-card relative h-[480px] rounded-[20px] p-8 flex flex-col justify-between overflow-hidden shadow-md group border border-[#1A202C]/20"
            style={{
              backgroundImage: `linear-gradient(to bottom, rgba(26, 32, 44, 0.5), rgba(26, 32, 44, 0.85)), url('https://res.cloudinary.com/dhkyla1rv/image/upload/v1783517637/861243128782592550.jpg')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
            onMouseEnter={(e) => gsap.to(e.currentTarget, { y: -8, duration: 0.3, ease: "power2.out" })}
            onMouseLeave={(e) => gsap.to(e.currentTarget, { y: 0, duration: 0.3, ease: "power2.out" })}
          >
            <div>
              <div className="text-[12px] font-bold tracking-wider text-[#CBD2DA] uppercase mb-4">03</div>
              <div className="h-[1px] w-full bg-white/20" />
            </div>
            
            <div className="mt-auto pr-8">
              <h3 className="text-2xl sm:text-[28px] font-display font-extrabold text-[#F7F8FA] mb-4 leading-snug">
                Core values
              </h3>
              <p className="text-[14px] text-[#CBD2DA] leading-relaxed mb-6">
                We power businesses with cutting-edge web solutions that enhance digital presence and drive growth.
              </p>
              <a href="#values" className="inline-flex items-center text-[13px] font-semibold text-[#E2E8EF] hover:underline transition-all">
                Discover More <span className="ml-1">→</span>
              </a>
            </div>

            {/* Bottom right corner arrow button */}
            <div className="absolute bottom-6 right-6 w-11 h-11 rounded-full bg-[#F7F8FA] text-[#1A202C] flex items-center justify-center transition-all duration-300 group-hover:bg-[#E2E8EF] group-hover:text-[#1A202C] shadow-sm z-20">
              <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
            </div>
          </div>

        </div>

        {/* BOTTOM MARQUEE SLIDER */}
        <div className="marquee-strip w-full bg-[#F7F8FA] border-t border-[#E2E8EF] py-8 mt-[60px] overflow-hidden select-none">
          <div className="relative w-full flex overflow-x-hidden">
            {/* Scroll container */}
            <div className="animate-marquee flex items-center whitespace-nowrap gap-12 text-[18px] text-[#1A202C] font-semibold">
              
              {/* Set 1 */}
              <span>Luxury community</span>
              <div className="inline-block w-20 h-12 rounded-full overflow-hidden bg-neutral-200 shadow-sm shrink-0">
                <img src="https://res.cloudinary.com/dhkyla1rv/image/upload/v1783416631/Luxury_villa_with_sports_car_202607071105_2.jpg" alt="Villa" className="w-full h-full object-cover" />
              </div>
              
              <span>Comprehensive amenities</span>
              <div className="inline-block w-20 h-12 rounded-full overflow-hidden bg-neutral-200 shadow-sm shrink-0">
                <img src="https://res.cloudinary.com/dhkyla1rv/image/upload/v1783416631/Luxury_villa_with_sports_car_202607071105_2.jpg" alt="Villa" className="w-full h-full object-cover" />
              </div>
              
              <span>Professional services</span>
              <div className="inline-block w-20 h-12 rounded-full overflow-hidden bg-neutral-200 shadow-sm shrink-0">
                <img src="https://res.cloudinary.com/dhkyla1rv/image/upload/v1783416631/Luxury_villa_with_sports_car_202607071105_2.jpg" alt="Villa" className="w-full h-full object-cover" />
              </div>
              
              <span>Premium locations</span>
              <div className="inline-block w-20 h-12 rounded-full overflow-hidden bg-neutral-200 shadow-sm shrink-0">
                <img src="https://res.cloudinary.com/dhkyla1rv/image/upload/v1783416631/Luxury_villa_with_sports_car_202607071105_2.jpg" alt="Villa" className="w-full h-full object-cover" />
              </div>

              {/* Set 2 (Identical duplicate for infinite seamless loop) */}
              <span>Luxury community</span>
              <div className="inline-block w-20 h-12 rounded-full overflow-hidden bg-neutral-200 shadow-sm shrink-0">
                <img src="https://res.cloudinary.com/dhkyla1rv/image/upload/v1783416631/Luxury_villa_with_sports_car_202607071105_2.jpg" alt="Villa" className="w-full h-full object-cover" />
              </div>
              
              <span>Comprehensive amenities</span>
              <div className="inline-block w-20 h-12 rounded-full overflow-hidden bg-neutral-200 shadow-sm shrink-0">
                <img src="https://res.cloudinary.com/dhkyla1rv/image/upload/v1783416631/Luxury_villa_with_sports_car_202607071105_2.jpg" alt="Villa" className="w-full h-full object-cover" />
              </div>
              
              <span>Professional services</span>
              <div className="inline-block w-20 h-12 rounded-full overflow-hidden bg-neutral-200 shadow-sm shrink-0">
                <img src="https://res.cloudinary.com/dhkyla1rv/image/upload/v1783416631/Luxury_villa_with_sports_car_202607071105_2.jpg" alt="Villa" className="w-full h-full object-cover" />
              </div>
              
              <span>Premium locations</span>
              <div className="inline-block w-20 h-12 rounded-full overflow-hidden bg-neutral-200 shadow-sm shrink-0">
                <img src="https://res.cloudinary.com/dhkyla1rv/image/upload/v1783416631/Luxury_villa_with_sports_car_202607071105_2.jpg" alt="Villa" className="w-full h-full object-cover" />
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* YOUR TRUSTED REAL ESTATE EXPERTS SECTION */}
      <section className="trusted-section relative w-full h-screen min-h-[700px] overflow-hidden bg-white">
        {/* Background Image Layer (Ken Burns Target) */}
        <div 
          className="trusted-bg-image absolute inset-0 w-full h-full bg-cover bg-no-repeat z-0"
          style={{
            backgroundImage: `url('https://res.cloudinary.com/dhkyla1rv/image/upload/v1783416630/Hand_holding_house_model_2K_202607071126_2.jpg')`,
            backgroundPosition: 'center',
          }}
        />

        {/* TOP CENTER — HEADLINE */}
        <div className="trusted-headline absolute top-[6%] left-1/2 -translate-x-1/2 text-center w-full max-w-4xl px-4 z-10 select-none">
          <h2 className="line-1 text-[13px] sm:text-[15px] font-bold text-[#1A202C] uppercase tracking-[3px] leading-none">
            TRUSTED REAL ESTATE
          </h2>
        </div>

        {/* TOP RIGHT — FLOATING STATS CARD */}
        <div className="stats-card absolute top-[35%] right-[6%] z-10 bg-white/92 backdrop-blur-md rounded-[16px] p-4 lg:p-5 shadow-[0_8px_32px_rgba(26,32,44,0.12)] w-[180px] border border-white/40 select-none">
          {/* Row 1: Overlapping Avatars */}
          <div className="flex items-center -space-x-2 mb-3">
            <div className="w-7 h-7 rounded-full overflow-hidden border border-white shadow-sm shrink-0">
              <img src="https://res.cloudinary.com/dhkyla1rv/image/upload/v1783518995/james.jpg" alt="James" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="w-7 h-7 rounded-full overflow-hidden border border-white shadow-sm shrink-0">
              <img src="https://res.cloudinary.com/dhkyla1rv/image/upload/v1783518996/elena.jpg" alt="Elena" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="w-7 h-7 rounded-full overflow-hidden border border-white shadow-sm shrink-0">
              <img src="https://res.cloudinary.com/dhkyla1rv/image/upload/v1783518996/David.jpg" alt="David" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="w-7 h-7 rounded-full overflow-hidden border border-white shadow-sm shrink-0">
              <img src="https://res.cloudinary.com/dhkyla1rv/image/upload/v1783518997/Sarah.jpg" alt="Sarah" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
          </div>
          {/* Row 2: Value */}
          <div className="counter-3 text-[22px] font-extrabold text-[#1A202C] leading-tight">
            $343.83k
          </div>
          {/* Row 3: Subtitle */}
          <div className="text-[12px] text-[#4A5568] font-medium mt-0.5">
            Happy Customers
          </div>
        </div>

        {/* BOTTOM LEFT — TWO STATS WITH DIVIDER */}
        <div className="absolute bottom-[8%] left-[5%] z-10 flex items-center select-none">
          {/* STAT BLOCK 1 */}
          <div className="stat-block-1 flex flex-col items-start">
            <div className="counter-1 text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-[#1A202C] leading-none">
              938K+
            </div>
            <div className="text-[12px] text-[#4A5568] leading-normal font-medium mt-2">
              Estate distributed with<br />full fledge satisfaction
            </div>
          </div>

          {/* DIVIDER */}
          <div className="stat-divider mx-6 lg:mx-8 w-[4px] h-[60px] bg-gradient-to-b from-[#2D3748] to-[#CBD2DA] rounded-full shrink-0" />

          {/* STAT BLOCK 2 */}
          <div className="stat-block-2 flex flex-col items-start">
            <div className="counter-2 text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-[#1A202C] leading-none">
              185M+
            </div>
            <div className="text-[12px] text-[#4A5568] leading-normal font-medium mt-2">
              USD-backed project<br />transactions
            </div>
          </div>
        </div>
      </section>

      {/* PROPERTY INSIGHTS SECTION */}
      <section className="insights-section relative w-full bg-[#F7F8FA] py-[100px] px-6 lg:px-[80px] min-h-screen flex flex-col justify-center select-none">
        {/* TOP AREA — Label + Centered Paragraph */}
        <div className="w-full flex flex-col md:flex-row md:items-start md:justify-between mb-16 gap-6">
          {/* Top-left label */}
          <div className="insights-label flex items-center gap-2 text-[11px] font-semibold text-[#2D3748] tracking-[2px] uppercase shrink-0 mt-1">
            <span className="w-2 h-2 rounded-full bg-[#2D3748] block shrink-0" />
            <span>Property Insights</span>
          </div>

          {/* Center paragraph (large descriptive text) */}
          <div className="w-full max-w-[680px] md:mr-[10%] lg:mr-[15%]">
            <p className="insights-paragraph text-left md:text-center text-[clamp(16px,2vw,22px)] text-[#1A202C] leading-[1.7] pt-4">
              Buyers seek properties with <span className="text-[#4A5568] font-semibold">premium locations across luxury developments</span> and master-planned communities as part of their long-term investment and lifestyle goals.
            </p>
          </div>
        </div>

        {/* MAIN TWO-COLUMN LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-[60px] items-start w-full max-w-7xl mx-auto">
          {/* LEFT COLUMN — Property Image Card */}
          <div className="property-image-card relative rounded-[24px] overflow-hidden h-[520px] shadow-[0_20px_60px_rgba(26,32,44,0.15)] bg-[#1A202C]">
            <img 
              src="https://res.cloudinary.com/dhkyla1rv/image/upload/v1783416631/Luxury_villa_with_sports_car_202607071105_2.jpg"
              alt="Horizon Villa, Dubai"
              className="property-image-card-img absolute inset-0 w-full h-[120%] object-cover select-none pointer-events-none"
              style={{ top: '-10%' }}
              referrerPolicy="no-referrer"
            />
            


            {/* BOTTOM of card — Property Info Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-8 z-10 bg-gradient-to-t from-[#1A202C]/90 to-transparent">
              <div className="property-overlay-text">
                <h4 className="text-xl font-bold text-[#F7F8FA] tracking-tight">Horizon Villa, Dubai</h4>
                <p className="text-[13px] text-[#CBD2DA] mt-1 font-medium">Luxury Property · Starting $1.2M</p>
              </div>
            </div>

            {/* BOTTOM RIGHT corner decorative dots */}
            <div className="absolute bottom-8 right-8 flex flex-col gap-1 opacity-50 z-10">
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-[#F7F8FA]" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#F7F8FA]" />
              </div>
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-[#F7F8FA]" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#F7F8FA]" />
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN — Three Info Cards */}
          <div className="flex flex-col gap-4">
            {/* CARD 1 — Why Buyers Choose Us */}
            <div 
              className="info-card bg-white rounded-[16px] p-6 shadow-[0_4px_20px_rgba(26,32,44,0.06)] border border-[#E2E8EF] transition-all duration-300"
              onMouseEnter={(e) => gsap.to(e.currentTarget, {
                y: -6,
                boxShadow: "0 12px 40px rgba(26,32,44,0.14)",
                duration: 0.3,
                ease: "power2.out"
              })}
              onMouseLeave={(e) => gsap.to(e.currentTarget, {
                y: 0,
                boxShadow: "0 4px 20px rgba(26,32,44,0.06)",
                duration: 0.3,
                ease: "power2.out"
              })}
            >
              <div className="flex items-center gap-3 mb-4">
                <h3 className="text-[15px] font-bold text-[#1A202C]">Why Buyers Choose Us</h3>
              </div>
              <ul className="space-y-2">
                <li className="bullet-item flex items-start gap-2 text-[12px] text-[#4A5568] leading-[1.8]">
                  <span className="text-[#2D3748] font-bold">·</span>
                  <span>Access to exclusive off-market luxury listings</span>
                </li>
                <li className="bullet-item flex items-start gap-2 text-[12px] text-[#4A5568] leading-[1.8]">
                  <span className="text-[#2D3748] font-bold">·</span>
                  <span>Personalized property matching and consultation</span>
                </li>
                <li className="bullet-item flex items-start gap-2 text-[12px] text-[#4A5568] leading-[1.8]">
                  <span className="text-[#2D3748] font-bold">·</span>
                  <span>Streamlined end-to-end buying experience</span>
                </li>
              </ul>
            </div>

            {/* CARD 2 — Market Challenges */}
            <div 
              className="info-card bg-white rounded-[16px] p-6 shadow-[0_4px_20px_rgba(26,32,44,0.06)] border border-[#E2E8EF] transition-all duration-300"
              onMouseEnter={(e) => gsap.to(e.currentTarget, {
                y: -6,
                boxShadow: "0 12px 40px rgba(26,32,44,0.14)",
                duration: 0.3,
                ease: "power2.out"
              })}
              onMouseLeave={(e) => gsap.to(e.currentTarget, {
                y: 0,
                boxShadow: "0 4px 20px rgba(26,32,44,0.06)",
                duration: 0.3,
                ease: "power2.out"
              })}
            >
              <div className="flex items-center gap-3 mb-4">
                <h3 className="text-[15px] font-bold text-[#1A202C]">Market Challenges</h3>
              </div>
              <ul className="space-y-2">
                <li className="bullet-item flex items-start gap-2 text-[12px] text-[#4A5568] leading-[1.8]">
                  <span className="text-[#2D3748] font-bold">·</span>
                  <span>Rising property prices in prime locations</span>
                </li>
                <li className="bullet-item flex items-start gap-2 text-[12px] text-[#4A5568] leading-[1.8]">
                  <span className="text-[#2D3748] font-bold">·</span>
                  <span>Limited inventory in high-demand communities</span>
                </li>
                <li className="bullet-item flex items-start gap-2 text-[12px] text-[#4A5568] leading-[1.8]">
                  <span className="text-[#2D3748] font-bold">·</span>
                  <span>Complex legal and documentation processes</span>
                </li>
              </ul>
            </div>

            {/* CARD 3 — What Clients Need */}
            <div 
              className="info-card bg-white rounded-[16px] p-6 shadow-[0_4px_20px_rgba(26,32,44,0.06)] border border-[#E2E8EF] transition-all duration-300"
              onMouseEnter={(e) => gsap.to(e.currentTarget, {
                y: -6,
                boxShadow: "0 12px 40px rgba(26,32,44,0.14)",
                duration: 0.3,
                ease: "power2.out"
              })}
              onMouseLeave={(e) => gsap.to(e.currentTarget, {
                y: 0,
                boxShadow: "0 4px 20px rgba(26,32,44,0.06)",
                duration: 0.3,
                ease: "power2.out"
              })}
            >
              <div className="flex items-center gap-3 mb-4">
                <h3 className="text-[15px] font-bold text-[#1A202C]">What Clients Need</h3>
              </div>
              <ul className="space-y-2">
                <li className="bullet-item flex items-start gap-2 text-[12px] text-[#4A5568] leading-[1.8]">
                  <span className="text-[#2D3748] font-bold">·</span>
                  <span>Clear overview of available properties and pricing</span>
                </li>
                <li className="bullet-item flex items-start gap-2 text-[12px] text-[#4A5568] leading-[1.8]">
                  <span className="text-[#2D3748] font-bold">·</span>
                  <span>Trusted agent with deep local market knowledge</span>
                </li>
                <li className="bullet-item flex items-start gap-2 text-[12px] text-[#4A5568] leading-[1.8]">
                  <span className="text-[#2D3748] font-bold">·</span>
                  <span>Transparent process from search to handover</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="testimonials-section relative w-full bg-[#F7F8FA] py-[100px] px-6 lg:px-[80px] border-t border-[#E2E8EF]">
        {/* TOP HEADER — Centered */}
        <div className="w-full flex flex-col items-center text-center mb-[60px]">
          <div className="testimonials-label flex items-center gap-2 text-[13px] font-semibold text-[#2D3748] tracking-[2px] uppercase select-none">
            <span className="w-2 h-2 rounded-full bg-[#2D3748] block shrink-0" />
            <span>Testimonials</span>
          </div>
          <h2 className="testimonials-headline text-[clamp(36px,5vw,56px)] font-bold text-[#1A202C] mt-3 tracking-tight font-serif italic">
            What Our Clients Say
          </h2>
        </div>

        {/* MAIN LAYOUT — Two Column Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-[420px_1fr] gap-8 xl:gap-[32px] items-start w-full max-w-7xl mx-auto">
          {/* LEFT COLUMN — Featured Client Image Card */}
          <div className="featured-client-card relative rounded-[24px] overflow-hidden h-[520px] shadow-[0_24px_64px_rgba(26,32,44,0.18)] bg-[#1A202C] select-none">
            <img 
              src="https://res.cloudinary.com/dhkyla1rv/image/upload/v1783518997/Sarah.jpg"
              alt="Featured Client"
              className="featured-image w-full h-full object-cover object-center pointer-events-none"
              referrerPolicy="no-referrer"
            />
            {/* Bottom Gradient Overlay */}
            <div className="absolute inset-x-0 bottom-0 p-8 pt-24 bg-gradient-to-t from-[#1A202C] via-[#1A202C]/60 to-transparent z-10 flex flex-col justify-end h-full">
              <p className="featured-quote text-[16px] text-[#F7F8FA] italic leading-[1.6] mb-5 font-medium max-w-[340px]">
                "Finding my dream villa was seamless. The team understood exactly what I needed and delivered beyond expectations."
              </p>
              
              <div className="flex items-center gap-3">
                <div className="featured-avatar w-11 h-11 rounded-full border-2 border-white/50 bg-[#2D3748] flex items-center justify-center text-xs font-bold text-white shrink-0 uppercase">
                  SM
                </div>
                <div>
                  <h4 className="featured-name text-[15px] font-bold text-[#F7F8FA] leading-none">Sarah Mitchell</h4>
                  <p className="featured-role text-[12px] text-[#CBD2DA] mt-1.5 font-medium">Property Investor</p>
                </div>
              </div>
            </div>
            
            {/* Quotation mark decoration */}
            <div className="absolute bottom-6 right-6 text-[100px] text-white/8 font-serif leading-none pointer-events-none select-none z-10">
              ”
            </div>
          </div>

          {/* RIGHT COLUMN — 2x2 Review Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 h-full">
            {clientData.map((client, index) => {
              const initials = client.name.split(" ").map(n => n[0]).join("");
              return (
                <div 
                  key={client.id}
                  className="review-card bg-white rounded-[20px] p-7 border border-[#E2E8EF] shadow-[0_4px_24px_rgba(26,32,44,0.07)] cursor-pointer flex flex-col justify-between transition-all duration-300 relative"
                  style={{
                    borderColor: activeCardIndex === index ? '#2D3748' : '#E2E8EF',
                    boxShadow: activeCardIndex === index ? '0 12px 40px rgba(26,32,44,0.18)' : '0 4px 24px rgba(26,32,44,0.07)',
                    transform: activeCardIndex === index ? 'scale(1.03)' : 'scale(1)'
                  }}
                  onClick={() => handleCardClick(index)}
                  onMouseEnter={(e) => {
                    if (activeCardIndex !== index) {
                      gsap.to(e.currentTarget, {
                        y: -6,
                        duration: 0.3,
                        ease: "power2.out"
                      });
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (activeCardIndex !== index) {
                      gsap.to(e.currentTarget, {
                        y: 0,
                        duration: 0.3,
                        ease: "power2.out"
                      });
                    }
                  }}
                >
                  <div>
                    {/* Stars Rating with specific class for target entrance animation */}
                    <div className="star-rating flex gap-0.5 text-[#2D3748] text-[18px] mb-4">
                      <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                    </div>

                    {/* Review text */}
                    <p className="text-[13px] sm:text-[14px] text-[#4A5568] leading-[1.6] mb-6 font-medium">
                      {client.quote}
                    </p>
                  </div>

                  {/* Client Row */}
                  <div className="flex items-center gap-3 mt-auto">
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-200 bg-[#CBD2DA] flex items-center justify-center text-xs font-bold text-[#1A202C] uppercase shrink-0">
                      <img 
                        src={client.image} 
                        alt={client.name} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <h4 className="text-[14px] font-semibold text-[#1A202C] leading-none">{client.name}</h4>
                      <p className="text-[12px] text-[#4A5568] mt-1.5 font-medium">{client.role}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED PROPERTIES & PROPERTY JOURNAL SECTION */}
      <section className="featured-property-section relative w-full bg-[#FFFFFF] py-[100px] px-6 lg:px-[80px]">
        {/* SUB-SECTION 1 — Featured Property */}
        <div className="w-full max-w-7xl mx-auto">
          {/* Header Row */}
          <div className="featured-section-header flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-[28px]">
            <h2 className="text-[32px] font-bold text-[#1A202C]">Featured Property</h2>
            <button 
              className="w-fit border-[1.5px] border-[#1A202C] rounded-full px-[22px] py-[10px] text-[13px] text-[#1A202C] bg-transparent cursor-pointer font-medium transition-all duration-300 hover:bg-[#1A202C] hover:text-[#F7F8FA]"
            >
              See 268 New Projects ↗
            </button>
          </div>

          {/* Asymmetric Image Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-[1.8fr_1fr_1fr] md:grid-rows-[260px_260px] gap-3 h-auto md:h-[532px] w-full">
            {/* Card 1: Large Featured (spans full height left) */}
            <div 
              className="featured-card-large relative rounded-[16px] overflow-hidden cursor-pointer h-[320px] md:h-auto md:row-span-2 select-none group"
              onClick={() => openPropertyModal(propertyData[0])}
            >
              <img 
                src={propertyData[0].image} 
                alt={propertyData[0].title}
                className="w-full h-full object-cover transition-transform duration-500 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A202C]/90 to-transparent p-6 flex flex-col justify-end">
                <span className="text-[11px] text-[#CBD2DA] uppercase tracking-wider font-semibold">by Horizon Estate</span>
                <div className="flex justify-between items-end mt-2">
                  <h3 className="text-[18px] font-bold text-[#F7F8FA]">{propertyData[0].title}</h3>
                  <div className="text-right shrink-0">
                    <span className="block text-[11px] text-[#CBD2DA] uppercase tracking-wider">Start From</span>
                    <span className="text-[15px] font-bold text-[#F7F8FA]">{propertyData[0].price}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: top-center */}
            <div 
              className="featured-card-small relative rounded-[14px] overflow-hidden cursor-pointer h-[200px] md:h-full select-none group"
              onClick={() => openPropertyModal(propertyData[1])}
            >
              <img 
                src={propertyData[1].image} 
                alt={propertyData[1].title}
                className="w-full h-full object-cover transition-transform duration-500 ease-out"
                referrerPolicy="no-referrer"
              />
              {/* hover overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300" />
            </div>

            {/* Card 3: top-right */}
            <div 
              className="featured-card-small relative rounded-[14px] overflow-hidden cursor-pointer h-[200px] md:h-full select-none group"
              onClick={() => openPropertyModal(propertyData[2])}
            >
              <img 
                src={propertyData[2].image} 
                alt={propertyData[2].title}
                className="w-full h-full object-cover transition-transform duration-500 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300" />
            </div>

            {/* Card 4: bottom-center */}
            <div 
              className="featured-card-small relative rounded-[14px] overflow-hidden cursor-pointer h-[200px] md:h-full select-none group"
              onClick={() => openPropertyModal(propertyData[3])}
            >
              <img 
                src={propertyData[3].image} 
                alt={propertyData[3].title}
                className="w-full h-full object-cover transition-transform duration-500 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300" />
            </div>

            {/* Card 5: bottom-right */}
            <div 
              className="featured-card-small relative rounded-[14px] overflow-hidden cursor-pointer h-[200px] md:h-full select-none group"
              onClick={() => openPropertyModal(propertyData[4])}
            >
              <img 
                src={propertyData[4].image} 
                alt={propertyData[4].title}
                className="w-full h-full object-cover transition-transform duration-500 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300" />
            </div>
          </div>
        </div>

        {/* SUB-SECTION 2 — Property Journal */}
        <div className="journal-section w-full max-w-7xl mx-auto mt-[80px]">
          {/* Header Row */}
          <div className="journal-section-header flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-[28px]">
            <h2 className="text-[32px] font-bold text-[#1A202C]">Property Journal</h2>
            <button 
              className="w-fit border-[1.5px] border-[#1A202C] rounded-full px-[22px] py-[10px] text-[13px] text-[#1A202C] bg-transparent cursor-pointer font-medium transition-all duration-300 hover:bg-[#1A202C] hover:text-[#F7F8FA]"
            >
              See More ↗
            </button>
          </div>

          {/* 4-Column Article Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {journalArticles.map((article) => (
              <div 
                key={article.id} 
                className="article-card flex flex-col cursor-pointer group"
              >
                <div className="h-[220px] w-full rounded-[14px] overflow-hidden mb-[16px]">
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <div className="flex justify-between items-start gap-2">
                  <h3 className="text-[16px] font-semibold text-[#1A202C] leading-[1.4] max-w-[85%]">
                    {article.title}
                  </h3>
                  <span className="text-[16px] text-[#1A202C] flex-shrink-0">↗</span>
                </div>
                
                <p className="mt-[8px] text-[13px] text-[#4A5568] leading-[1.6]">
                  {article.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section relative w-full min-h-[700px] md:h-screen overflow-hidden">
        {/* Background Image Layer */}
        <img 
          src="https://res.cloudinary.com/dhkyla1rv/image/upload/v1783503400/Modern_building_exterior_desert___202607081101_1.jpg"
          alt="Modern building exterior desert"
          className="contact-bg-image absolute inset-0 w-full h-full object-cover object-left-center z-0"
          referrerPolicy="no-referrer"
        />

        {/* Two-Column Grid Layout */}
        <div 
          className="relative z-1 grid grid-cols-1 md:grid-cols-2 gap-10 items-center min-h-[700px] h-full w-full px-6 md:px-[80px] py-[80px]"
          style={{ perspective: 1000 }}
        >
          {/* Left Column: Text Content over Image */}
          <div className="relative z-2 self-start mt-[60px]">
            <h2 
              className="contact-headline font-serif italic font-bold text-white leading-[1.1] mb-3"
              style={{ 
                fontSize: "clamp(36px, 5vw, 56px)",
                textShadow: "0 2px 20px rgba(26,32,44,0.3)"
              }}
            >
              Get in touch
            </h2>
            <p 
              className="contact-subtext text-[15px] text-white/85 font-normal"
              style={{ textShadow: "0 1px 8px rgba(26,32,44,0.2)" }}
            >
              We'd love to hear from you!
            </p>
          </div>

          {/* Right Column: Floating Contact Form Card */}
          <div className="contact-form-card relative z-2 bg-white/97 backdrop-blur-[20px] rounded-[20px] p-[40px] px-[36px] shadow-[0_24px_80px_rgba(26,32,44,0.18)] max-w-[460px] w-full ml-auto">
            <h3 className="contact-card-title text-[26px] font-bold text-[#1A202C] mb-[4px]">Contact us</h3>
            <p className="text-[13px] text-[#4A5568] mb-[28px]">We'd love to hear from you!</p>

            <form className="contact-form" onSubmit={handleFormSubmit}>
              <div className="form-fields-wrapper">
                <div className="form-field-group mb-[20px]">
                  <label className="block text-[13px] font-medium text-[#1A202C] mb-[6px]">Name</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Your full name"
                    className="contact-input w-full border-[1.5px] border-[#E2E8EF] rounded-[10px] py-[12px] px-[16px] text-[14px] text-[#1A202C] bg-white outline-none transition-all duration-200 focus:border-[#2D3748] focus:shadow-[0_0_0_3px_rgba(45,55,72,0.08)] placeholder-[#CBD2DA]"
                    onFocus={handleInputFocus}
                    onBlur={handleInputBlur}
                  />
                </div>

                <div className="form-field-group mb-[20px]">
                  <label className="block text-[13px] font-medium text-[#1A202C] mb-[6px]">Your email</label>
                  <input 
                    type="email" 
                    required
                    placeholder="Your email address"
                    className="contact-input w-full border-[1.5px] border-[#E2E8EF] rounded-[10px] py-[12px] px-[16px] text-[14px] text-[#1A202C] bg-white outline-none transition-all duration-200 focus:border-[#2D3748] focus:shadow-[0_0_0_3px_rgba(45,55,72,0.08)] placeholder-[#CBD2DA]"
                    onFocus={handleInputFocus}
                    onBlur={handleInputBlur}
                  />
                </div>

                <div className="form-field-group mb-[20px]">
                  <label className="block text-[13px] font-medium text-[#1A202C] mb-[6px]">Your messages</label>
                  <textarea 
                    required
                    placeholder="Your messages here"
                    className="contact-textarea w-full border-[1.5px] border-[#E2E8EF] rounded-[10px] py-[12px] px-[16px] text-[14px] text-[#1A202C] bg-white outline-none transition-all duration-200 focus:border-[#2D3748] focus:shadow-[0_0_0_3px_rgba(45,55,72,0.08)] placeholder-[#CBD2DA] h-[120px] resize-none"
                    onFocus={handleInputFocus}
                    onBlur={handleInputBlur}
                  />
                </div>

                <button 
                  type="submit"
                  className="submit-btn w-full bg-[#1A202C] text-[#F7F8FA] border-none rounded-[10px] py-[16px] text-[15px] font-semibold cursor-pointer tracking-[0.5px] mt-[8px] transition-all"
                  onMouseEnter={handleButtonMouseEnter}
                  onMouseLeave={handleButtonMouseLeave}
                >
                  Submit
                </button>
              </div>

              {/* SUCCESS MESSAGE */}
              <div 
                className="success-message text-center py-[40px]"
                style={{ display: "none" }}
              >
                <div className="text-[48px] mb-[16px] text-emerald-500">✓</div>
                <h3 className="text-[22px] font-bold text-[#1A202C]">
                  Message Sent!
                </h3>
                <p className="text-[14px] text-[#4A5568] mt-[8px]">
                  Our team will get back to you within 24 hours.
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="faq-section relative w-full bg-[#FFFFFF] py-[100px] px-6 md:px-[80px]">
        <div className="w-full max-w-[760px] mx-auto">
          {/* FAQ HEADER */}
          <div className="faq-header text-center mb-[56px]">
            <span className="faq-label block text-[11px] font-semibold text-[#4A5568] tracking-[3px] uppercase mb-[12px]">
              FAQS
            </span>
            <h2 
              className="faq-headline font-serif italic font-bold text-[#1A202C] leading-[1.1] mb-[12px]"
              style={{ fontSize: "clamp(28px, 4vw, 48px)" }}
            >
              Frequently asked questions
            </h2>
            <p className="faq-subtext text-[14px] text-[#4A5568]">
              Explore our latest articles and real estate advice.
            </p>
          </div>

          {/* FAQ ACCORDION */}
          <div className="faq-accordion-container max-w-[680px] mx-auto flex flex-col gap-0">
            {/* FAQ Item 1 */}
            <div className="faq-item border-t border-[#E2E8EF] py-[22px] cursor-pointer">
              <div className="faq-question flex justify-between items-center gap-4">
                <span className="faq-question-text text-[15px] font-medium text-[#1A202C] leading-[1.4] transition-colors duration-200">
                  How do I start searching for a property?
                </span>
                <button className="faq-toggle w-[36px] h-[36px] rounded-[8px] bg-[#1A202C] text-[#F7F8FA] text-[20px] font-light flex items-center justify-center border-none cursor-pointer shrink-0">
                  <span className="faq-icon line-none leading-none select-none">+</span>
                </button>
              </div>
              <div className="faq-answer overflow-hidden h-0 opacity-0 transition-all">
                <p className="text-[14px] text-[#4A5568] leading-[1.7] max-w-[580px] pt-[12px] pb-[4px]">
                  Begin by browsing our curated listings filtered by location, budget, and property type. Our expert agents are available to guide you through every step — from shortlisting to final handover. Schedule a free consultation to get started.
                </p>
              </div>
            </div>

            {/* FAQ Item 2 */}
            <div className="faq-item border-t border-[#E2E8EF] py-[22px] cursor-pointer">
              <div className="faq-question flex justify-between items-center gap-4">
                <span className="faq-question-text text-[15px] font-medium text-[#1A202C] leading-[1.4] transition-colors duration-200">
                  What areas do you specialize in?
                </span>
                <button className="faq-toggle w-[36px] h-[36px] rounded-[8px] bg-[#1A202C] text-[#F7F8FA] text-[20px] font-light flex items-center justify-center border-none cursor-pointer shrink-0">
                  <span className="faq-icon line-none leading-none select-none">+</span>
                </button>
              </div>
              <div className="faq-answer overflow-hidden h-0 opacity-0 transition-all">
                <p className="text-[14px] text-[#4A5568] leading-[1.7] max-w-[580px] pt-[12px] pb-[4px]">
                  We specialize in premium residential and commercial properties across Dubai Marina, Downtown Dubai, Palm Jumeirah, and emerging master-planned communities across the UAE. Our portfolio also extends to select international luxury markets.
                </p>
              </div>
            </div>

            {/* FAQ Item 3 */}
            <div className="faq-item border-t border-[#E2E8EF] py-[22px] cursor-pointer">
              <div className="faq-question flex justify-between items-center gap-4">
                <span className="faq-question-text text-[15px] font-medium text-[#1A202C] leading-[1.4] transition-colors duration-200">
                  Can I invest in property as an overseas buyer?
                </span>
                <button className="faq-toggle w-[36px] h-[36px] rounded-[8px] bg-[#1A202C] text-[#F7F8FA] text-[20px] font-light flex items-center justify-center border-none cursor-pointer shrink-0">
                  <span className="faq-icon line-none leading-none select-none">+</span>
                </button>
              </div>
              <div className="faq-answer overflow-hidden h-0 opacity-0 transition-all">
                <p className="text-[14px] text-[#4A5568] leading-[1.7] max-w-[580px] pt-[12px] pb-[4px]">
                  Absolutely. We have extensive experience working with international investors. Our team handles all documentation, legal requirements, and remote viewing arrangements to make the process seamless regardless of your location.
                </p>
              </div>
            </div>

            {/* FAQ Item 4 */}
            <div className="faq-item border-t border-[#E2E8EF] py-[22px] cursor-pointer">
              <div className="faq-question flex justify-between items-center gap-4">
                <span className="faq-question-text text-[15px] font-medium text-[#1A202C] leading-[1.4] transition-colors duration-200">
                  What is the typical buying process timeline?
                </span>
                <button className="faq-toggle w-[36px] h-[36px] rounded-[8px] bg-[#1A202C] text-[#F7F8FA] text-[20px] font-light flex items-center justify-center border-none cursor-pointer shrink-0">
                  <span className="faq-icon line-none leading-none select-none">+</span>
                </button>
              </div>
              <div className="faq-answer overflow-hidden h-0 opacity-0 transition-all">
                <p className="text-[14px] text-[#4A5568] leading-[1.7] max-w-[580px] pt-[12px] pb-[4px]">
                  The process typically takes 30 to 60 days from offer acceptance to handover for ready properties. Off-plan purchases follow developer timelines. We keep you informed at every milestone throughout the journey.
                </p>
              </div>
            </div>

            {/* FAQ Item 5 */}
            <div className="faq-item border-t border-b border-[#E2E8EF] py-[22px] cursor-pointer">
              <div className="faq-question flex justify-between items-center gap-4">
                <span className="faq-question-text text-[15px] font-medium text-[#1A202C] leading-[1.4] transition-colors duration-200">
                  Do you offer property management services?
                </span>
                <button className="faq-toggle w-[36px] h-[36px] rounded-[8px] bg-[#1A202C] text-[#F7F8FA] text-[20px] font-light flex items-center justify-center border-none cursor-pointer shrink-0">
                  <span className="faq-icon line-none leading-none select-none">+</span>
                </button>
              </div>
              <div className="faq-answer overflow-hidden h-0 opacity-0 transition-all">
                <p className="text-[14px] text-[#4A5568] leading-[1.7] max-w-[580px] pt-[12px] pb-[4px]">
                  Yes. Beyond buying and selling, we offer full-service property management including tenant sourcing, rent collection, maintenance coordination, and annual performance reporting for investment properties.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER SECTION */}
      <footer className="footer-section relative w-full bg-[#1A202C] overflow-hidden">
        {/* FOOTER TOP BAR */}
        <div className="relative z-10 bg-[#1A202C] py-[32px] px-6 md:px-[80px] flex flex-col sm:flex-row justify-between items-center gap-6 border-b border-white/8">
          {/* LEFT SIDE: Brand name + social icons row */}
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <span className="footer-brand text-[28px] font-extrabold text-[#F7F8FA] tracking-[-0.5px]">
              HORIZON ESTATE
            </span>
            <div className="flex gap-[12px]">
              <div className="social-icon w-[32px] h-[32px] border border-white/20 rounded-[6px] text-[#F7F8FA] flex items-center justify-center text-[14px] cursor-pointer font-serif leading-none select-none">
                ⊙
              </div>
              <div className="social-icon w-[32px] h-[32px] border border-white/20 rounded-[6px] text-[#F7F8FA] flex items-center justify-center text-[14px] cursor-pointer font-sans leading-none select-none">
                ✕
              </div>
              <div className="social-icon w-[32px] h-[32px] border border-white/20 rounded-[6px] text-[#F7F8FA] flex items-center justify-center text-[14px] cursor-pointer font-sans font-semibold leading-none select-none">
                in
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Nav links */}
          <div className="flex items-center gap-[40px]">
            <span className="footer-nav-link text-[12px] font-semibold text-[#F7F8FA]/60 tracking-[2px] uppercase cursor-pointer transition-colors">
              PROPERTIES
            </span>
            <span className="footer-nav-link text-[12px] font-semibold text-[#F7F8FA]/60 tracking-[2px] uppercase cursor-pointer transition-colors">
              ABOUT
            </span>
            <span className="footer-nav-link text-[12px] font-semibold text-[#F7F8FA]/60 tracking-[2px] uppercase cursor-pointer transition-colors">
              JOURNAL
            </span>
          </div>
        </div>

        {/* FOOTER BOTTOM: Full Width Property Image */}
        <div className="footer-image-container relative w-full h-[280px] overflow-hidden">
          <img 
            src="https://res.cloudinary.com/dhkyla1rv/image/upload/v1783416631/Luxury_villa_with_sports_car_202607071105_2.jpg"
            alt="Luxury villa with sports car"
            className="footer-bg-image w-full h-full object-cover object-[center_60%]"
            referrerPolicy="no-referrer"
          />
          {/* GRADIENT OVERLAY */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#1A202C]/70 via-[#1A202C]/20 to-[#1A202C]/50 z-1" />

          {/* BOTTOM COPYRIGHT BAR (over image) */}
          <div className="footer-copyright-bar absolute bottom-0 left-0 right-0 bg-[#1A202C]/60 backdrop-blur-[8px] py-[16px] px-6 md:px-[80px] flex flex-col md:flex-row justify-between items-center gap-4 z-10">
            <span className="text-[12px] text-[#F7F8FA]/60">
              © 2026 Horizon Estate. All rights reserved.
            </span>
            <div className="flex items-center gap-[16px] text-[12px] text-[#F7F8FA]/60">
              <span className="cursor-pointer hover:text-white transition-colors">Privacy Policy</span>
              <span>·</span>
              <span className="cursor-pointer hover:text-white transition-colors">Terms of Service</span>
              <span>·</span>
              <span className="cursor-pointer hover:text-white transition-colors">Cookie Policy</span>
            </div>
          </div>
        </div>
      </footer>

      {/* GSAP POPUP MODAL — On Image Click */}
      <div className="modal-overlay" onClick={(e) => {
        if (e.target === e.currentTarget) closePropertyModal();
      }}>
        <div className="modal-container">
          {/* Close button */}
          <button className="modal-close" onClick={closePropertyModal}>✕</button>
          
          {/* Left: Large Image */}
          <div className="modal-image-side">
            <img className="modal-main-image" src="" alt="" referrerPolicy="no-referrer" />
            <div className="modal-image-badge">
              <span className="badge-label">Featured Property</span>
              <span className="badge-price">$1,248,000</span>
            </div>
          </div>

          {/* Right: Property Details */}
          <div className="modal-details-side">
            <span className="modal-tag">For Sale</span>
            <h2 className="modal-title">Horizon Marina Villa</h2>
            <p className="modal-location">📍 Dubai Marina, UAE</p>
            
            <div className="modal-stats-row">
              <div className="modal-stat">
                <span className="stat-num">4</span>
                <span className="stat-label">Bedrooms</span>
              </div>
              <div className="modal-stat">
                <span className="stat-num">3</span>
                <span className="stat-label">Bathrooms</span>
              </div>
              <div className="modal-stat">
                <div className="flex items-baseline gap-0.5">
                  <span className="stat-num">320</span>
                  <span className="text-[22px] font-extrabold text-[#1A202C]">m²</span>
                </div>
                <span className="stat-label">Area</span>
              </div>
            </div>

            <p className="modal-description">
              A stunning contemporary villa offering panoramic marina views,
              premium finishes throughout, private pool and landscaped garden.
              Ideal for discerning buyers seeking luxury waterfront living.
            </p>

            <div className="modal-features">
              {/* Feature tags are populated dynamically */}
            </div>

            <button className="modal-cta">Book a Viewing →</button>
          </div>
        </div>
      </div>
      <ConciergeChatWidget />
    </div>
  );
}


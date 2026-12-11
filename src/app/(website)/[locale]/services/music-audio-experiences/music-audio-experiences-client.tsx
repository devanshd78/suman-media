"use client";


import { PreFooterBanner } from "@/components/shared/pre-footer-banner";
import { TextReveal } from "@/components/motion/text-reveal";
import { LocalizedContent } from "@/components/localization/localized-content";
import Link from "@/components/navigation/website-link";
import React, { useState, useRef } from "react";
import { NewsBlogsSection } from "@/components/landing/news-blogs-section";
import type { CmsFeaturedInsight, CmsMarketingPage } from "@/types/cms";

// Reusable Top-Right Arrow Button (turns solid white when hovering anywhere on the card)
const ArrowUpRightButton = () => <LocalizedContent>{(
    <div
        aria-label="View details"
        className="relative z-10 flex w-[3.75rem] h-[3.75rem] p-[0.875rem] justify-center items-center shrink-0 rounded-[2.5rem] bg-white/50 group-hover:bg-white transition-colors duration-300"
    >
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            style={{
                width: "2rem",
                height: "2rem",
                flexShrink: 0,
            }}
        >
            <path
                d="M8 24L24 8"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="black"
            />
            <path
                d="M11 8H24V21"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="black"
            />
        </svg>
    </div>
)}</LocalizedContent>;

interface MusicCardProps {
    imageNumber: number;
    title: React.ReactNode;
    subtext: string;
    widthStyle?: React.CSSProperties;
    gradientOpacity?: number;
    hasGradient?: boolean;
}

const MusicCard = ({
    imageNumber,
    title,
    subtext,
    widthStyle,
    gradientOpacity = 0.65,
    hasGradient = true,
}: MusicCardProps) => {
    const categoryImages = ["/images/music-audio/music-videos.png", "/images/music-audio/devotional-folk-and-cultural-music.png", "/images/music-audio/film-soundtracks.jpg", "/images/music-audio/music-production.jpg", "/images/music-audio/original-songs-and-composition.png", "/images/music-audio/music-publishing-and-distribution.jpg", "/images/music-audio/artist-collaborations.png"];
    const possiblePaths = [categoryImages[imageNumber - 1] ?? categoryImages[0]];

    const [pathIndex, setPathIndex] = useState(0);

    const handleImageError = () => {
        if (pathIndex < possiblePaths.length - 1) {
            setPathIndex((prev) => prev + 1);
        }
    };

    return <LocalizedContent>{(
        <div
            className="group relative overflow-hidden flex flex-col justify-between items-end cursor-pointer bg-[#D3D3D3]"
            style={{
                height: "31.25rem",
                padding: "2rem",
                borderRadius: "var(--Corner-radius-16, 1rem)",
                ...widthStyle,
            }}
        >
            <img
                src={possiblePaths[pathIndex]}
                onError={handleImageError}
                alt={typeof title === "string" ? title : `Music category ${imageNumber}`}
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105 z-0"
            />

            {hasGradient && (
                <div
                    className="absolute inset-0 pointer-events-none z-[1] transition-opacity duration-300"
                    style={{
                        background: `radial-gradient(101.5% 87.32% at 53.02% 2.59%, rgba(0, 0, 0, 0.00) 67.04%, rgba(0, 0, 0, ${gradientOpacity}) 88.52%)`,
                    }}
                />
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-[2]" />

            <ArrowUpRightButton />

            <div className="relative z-10 self-stretch flex flex-col items-start">
                <h3
                    className="text-white transition-transform duration-300"
                    style={{
                        fontFeatureSettings: "'liga' off, 'clig' off",
                        fontFamily:
                            'var(--Font-family-Heading, "Plus Jakarta Sans", sans-serif)',
                        fontSize: "var(--Font-size-Medium, 1.5rem)",
                        fontStyle: "normal",
                        fontWeight: 600,
                        lineHeight: "2rem",
                    }}
                >
                    {title}
                </h3>

                <div className="grid grid-rows-[0fr] opacity-0 group-hover:grid-rows-[1fr] group-hover:opacity-100 transition-all duration-300 ease-out">
                    <div className="overflow-hidden">
                        <p
                            className="pt-2 text-white/90"
                            style={{
                                fontFeatureSettings: "'liga' off, 'clig' off",
                                fontFamily:
                                    'var(--Font-family-Body, "Plus Jakarta Sans", sans-serif)',
                                fontSize: "var(--Font-size-Small, 1rem)",
                                fontStyle: "normal",
                                fontWeight: 400,
                                lineHeight: "var(--Line-height-Small, 1.5rem)",
                            }}
                        >
                            {subtext}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )}</LocalizedContent>;
};

// Section 3: Catalogue Data repeated 3 times (6 slides total) for smooth dragging
const CATALOGUE_SLIDES = [
    {
        id: 1,
        image: "/images/music-audio/music-audio-gallery-8.png",
        label: "Original Content",
        href: "https://www.youtube.com/@sumanmusicmarathi",
    },
    {
        id: 2,
        image: "/images/music-audio/music-audio-gallery-9.png",
        label: "Bhakti songs",
        href: "https://www.youtube.com/@sumanmusicbhakti",
    },
    {
        id: 3,
        image: "/images/music-audio/music-audio-gallery-8.png",
        label: "Original Content",
        href: "https://www.youtube.com/@sumanmusicmarathi",
    },
    {
        id: 4,
        image: "/images/music-audio/music-audio-gallery-9.png",
        label: "Bhakti songs",
        href: "https://www.youtube.com/@sumanmusicbhakti",
    },
    {
        id: 5,
        image: "/images/music-audio/music-audio-gallery-8.png",
        label: "Original Content",
        href: "https://www.youtube.com/@sumanmusicmarathi",
    },
    {
        id: 6,
        image: "/images/music-audio/music-audio-gallery-9.png",
        label: "Bhakti songs",
        href: "https://www.youtube.com/@sumanmusicbhakti",
    },
];

// Section 4: How This Works Steps Data
const HOW_IT_WORKS_STEPS = [
    {
        id: 1,
        icon: "/images/music-audio/lightbulb.svg",
        title: "Create",
        description: "Developing original musical ideas and compositions.",
    },
    {
        id: 2,
        icon: "/images/music-audio/cassette-tape.svg",
        title: "Produce",
        description: "Bringing music to life through recording and production.",
    },
    {
        id: 3,
        icon: "/images/music-audio/television.svg",
        title: "Publish",
        description: "Preparing music for release across relevant platforms.",
    },
    {
        id: 4,
        icon: "/images/music-audio/users-three.svg",
        title: "Distribute",
        description: "Connecting music with audiences across channels.",
    },
];

export default function MusicAudioClient({
    newsArticles,
    cmsPage,
}: {
    newsArticles?: CmsFeaturedInsight[] | null;
    cmsPage?: CmsMarketingPage | null;
} = {}) {
    // Drag-to-scroll state & refs for Section 3
    const sliderRef = useRef<HTMLDivElement>(null);
    const [isDown, setIsDown] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);
    const [hasDragged, setHasDragged] = useState(false);

    const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!sliderRef.current) return;
        setIsDown(true);
        setHasDragged(false);
        setStartX(e.pageX - sliderRef.current.offsetLeft);
        setScrollLeft(sliderRef.current.scrollLeft);
    };

    const handleMouseLeave = () => {
        setIsDown(false);
    };

    const handleMouseUp = () => {
        setIsDown(false);
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!isDown || !sliderRef.current) return;
        e.preventDefault();
        const x = e.pageX - sliderRef.current.offsetLeft;
        const walk = (x - startX) * 1.5;
        if (Math.abs(walk) > 8) {
            setHasDragged(true);
        }
        sliderRef.current.scrollLeft = scrollLeft - walk;
    };

    const handleSlideClick = (
        e: React.MouseEvent<HTMLAnchorElement>,
        href: string
    ) => {
        if (hasDragged) {
            e.preventDefault();
            return;
        }
        window.open(href, "_blank", "noopener,noreferrer");
    };

    return <LocalizedContent>{(
        <main className="music-audio-page w-full flex flex-col items-center bg-white">
            <style>{`
              @media (max-width: 1023px) {
                .music-audio-page .music-card-row > div {
                  flex: none !important;
                  width: 100% !important;
                  height: 22rem !important;
                }
              }
              @media (max-width: 640px) {
                .music-audio-page .music-pad {
                  padding-inline: 1.25rem !important;
                }
                .music-heading-1 {
                  font-size: clamp(1.75rem, 6vw, 2.5rem) !important;
                  line-height: 1.2 !important;
                  letter-spacing: -0.025rem !important;
                }
              }
            `}</style>
            {/* ==================== 1. HERO SECTION ==================== */}
            <section
                className="music-pad flex flex-col justify-center items-center self-stretch bg-cover bg-center bg-no-repeat w-full"
                style={{
                    minHeight: "28.4375rem",
                    padding: "7.5rem 3.5rem 6.25rem 3.5rem",
                    gap: "3.5rem",
                    backgroundImage: "url('/images/music-audio/gradient.png')",
                }}
            >
                <div className="flex flex-col md:flex-row justify-between items-center w-full gap-8">
                    <div
                        className="flex flex-col items-start flex-1"
                        style={{ gap: "0.25rem" }}
                    >
                        <span
                            className="self-stretch uppercase"
                            style={{
                                color: "var(--Light-Border-Text-Primary, #1A1A1A)",
                                fontFeatureSettings: "'liga' off, 'clig' off",
                                fontFamily:
                                    'var(--Font-family-Heading, "Plus Jakarta Sans")',
                                fontSize: "var(--Font-size-Tiny, 0.875rem)",
                                fontStyle: "normal",
                                fontWeight: 600,
                                lineHeight: "var(--Line-height-Tiny, 1.25rem)",
                            }}
                        >
                            MUSIC & AUDIO DIVISION
                        </span>

                        <TextReveal
                            as="h1"
                            text={"Creating Sounds That\nStay With You."}
                            effect="mask"
                            split="words"
                            delay={0.15}
                            className="music-heading-1"
                            style={{
                                color: "var(--Light-Border-Selected, #1A1A1A)",
                                fontFeatureSettings: "'liga' off, 'clig' off",
                                fontFamily:
                                    'var(--Font-family-Heading, "Plus Jakarta Sans")',
                                fontSize: "var(--Font-size-Heading-1, 2.5rem)",
                                fontStyle: "normal",
                                fontWeight: 600,
                                lineHeight: "var(--Line-height-Heading-1, 3rem)",
                                letterSpacing: "-0.03125rem",
                                margin: 0,
                            }}
                        />
                    </div>

                    <div
                        className="flex flex-col justify-center items-start flex-1 max-w-[34rem]"
                        style={{ gap: "1rem" }}
                    >
                        <p
                            style={{
                                color: "var(--Light-Border-Text-Primary, #1A1A1A)",
                                fontFeatureSettings: "'liga' off, 'clig' off",
                                fontFamily:
                                    'var(--Font-family-Body, "Plus Jakarta Sans")',
                                fontSize: "var(--Font-size-Small, 1rem)",
                                fontStyle: "normal",
                                fontWeight: 400,
                                lineHeight: "var(--Line-height-Small, 1.5rem)",
                            }}
                        >
                            From original music and film soundtracks to cultural music and
                            audio production, we bring stories to life through sound.
                        </p>

                        <Link href="/contact/form?type=general"
                            
                            className="bg-[#FFF] hover:bg-gray-50 transition-colors cursor-pointer"
                            style={{
                                display: "flex",
                                padding: "var(--Spacing-16, 1rem)",
                                justifyContent: "center",
                                alignItems: "center",
                                gap: "0.5rem",
                                borderRadius: "0.25rem",
                                background: "#FFF",
                            }}
                        >
                            <span
                                style={{
                                    color: "var(--Light-Border-Icon-Selected, #1A1A1A)",
                                    textAlign: "center",
                                    fontFeatureSettings: "'liga' off, 'clig' off",
                                    fontFamily: 'var(--Font-family-Body, "Inter", sans-serif)',
                                    fontSize: "var(--Font-size-Small, 1rem)",
                                    fontStyle: "normal",
                                    fontWeight: 600,
                                    lineHeight: "var(--Line-height-Small, 1.5rem)",
                                }}
                            >
                                Discuss a Project
                            </span>

                            <svg
                                style={{ width: "1rem", height: "1rem" }}
                                viewBox="0 0 16 16"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M6 12L10 8L6 4"
                                    stroke="var(--Light-Border-Icon-Selected, #1A1A1A)"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </Link>
                    </div>
                </div>
            </section>

            {/* ==================== 2. CONTENT FORMATS SECTION ==================== */}
            <section
                className="music-pad flex flex-col items-center bg-[#FFF] w-full"
                style={{
                    padding:
                        "3.5rem var(--Spacing-56, 3.5rem) 6.25rem var(--Spacing-56, 3.5rem)",
                    gap: "6.25rem",
                }}
            >
                <div
                    className="flex flex-col items-center"
                    style={{ gap: "0.25rem" }}
                >
                    <span
                        className="uppercase"
                        style={{
                            color: "var(--Light-Border-Text-Secondary, #969696)",
                            textAlign: "center",
                            fontFeatureSettings: "'liga' off, 'clig' off",
                            fontFamily:
                                'var(--Font-family-Heading, "Plus Jakarta Sans", sans-serif)',
                            fontSize: "var(--Font-size-Tiny, 0.875rem)",
                            fontStyle: "normal",
                            fontWeight: 600,
                            lineHeight: "var(--Line-height-Tiny, 1.25rem)",
                        }}
                    >
                        THING WE DO ACROSS MUSIC
                    </span>

                    <TextReveal
                        as="h2"
                        text={"Content Across Formats.\nOpportunities Across Platforms."}
                        effect="mask"
                        split="words"
                        className="music-heading-1"
                        style={{
                            color: "#000",
                            textAlign: "center",
                            fontFeatureSettings: "'liga' off, 'clig' off",
                            fontFamily:
                                'var(--Font-family-Heading, "Plus Jakarta Sans", sans-serif)',
                            fontSize: "var(--Font-size-Heading-1, 2.5rem)",
                            fontStyle: "normal",
                            fontWeight: 600,
                            lineHeight: "var(--Line-height-Heading-1, 3rem)",
                            letterSpacing: "-0.03125rem",
                            margin: 0,
                        }}
                    />
                </div>

                <div className="flex flex-col w-full" style={{ gap: "2rem" }}>
                    {/* ROW 1 */}
                    <div
                        className="music-card-row flex flex-col lg:flex-row w-full"
                        style={{ gap: "2rem" }}
                    >
                        <MusicCard
                            imageNumber={1}
                            title="Music Videos"
                            subtext="Visually captivating music videos crafted for artists, labels, and audiences."
                            widthStyle={{ flex: "1.2 1 0", minWidth: 0 }}
                            gradientOpacity={0.45}
                        />
                        <MusicCard
                            imageNumber={2}
                            title="Devotional, Folk & Cultural Music"
                            subtext="Music rooted in devotional traditions and regional culture."
                            widthStyle={{ flex: "1 1 0", minWidth: 0 }}
                            gradientOpacity={0.65}
                        />
                    </div>

                    {/* ROW 2 */}
                    <div
                        className="music-card-row flex flex-col lg:flex-row w-full"
                        style={{ gap: "2rem" }}
                    >
                        <MusicCard
                            imageNumber={3}
                            title={
                                <>
                                    Film Scores & Background <br />
                                    Music
                                </>
                            }
                            subtext="Cinematic scores and atmospheric themes tailored for film and visual media."
                            widthStyle={{ flex: "1 1 0", minWidth: 0 }}
                            gradientOpacity={0.65}
                        />
                        <MusicCard
                            imageNumber={4}
                            title="Music Production"
                            subtext="End-to-end arrangement, recording, mixing, and mastering in state-of-the-art studios."
                            widthStyle={{ flex: "1 1 0", minWidth: 0 }}
                            gradientOpacity={0.65}
                        />
                        <MusicCard
                            imageNumber={5}
                            title="Original Songs & Composition"
                            subtext="Fresh melodies and original compositions built to resonate with listeners."
                            widthStyle={{ flex: "1 1 0", minWidth: 0 }}
                            gradientOpacity={0.65}
                        />
                    </div>

                    {/* ROW 3 */}
                    <div
                        className="music-card-row flex flex-col lg:flex-row w-full"
                        style={{ gap: "2rem" }}
                    >
                        <MusicCard
                            imageNumber={6}
                            title="Music Publishing & Distribution"
                            subtext="Global release management and rights publishing across all major streaming platforms."
                            widthStyle={{ flex: "1.5 1 0", minWidth: 0 }}
                            gradientOpacity={0.65}
                        />
                        <MusicCard
                            imageNumber={7}
                            title="Artist Collaborations"
                            subtext="Bringing together diverse vocalists, musicians, and creators for unique sonic projects."
                            widthStyle={{ flex: "1 1 0", minWidth: 0 }}
                            hasGradient={false}
                        />
                    </div>
                </div>
            </section>

            {/* ==================== 3. MUSIC CATALOGUE DRAGGABLE SECTION ==================== */}
            <section
                className="music-pad flex flex-col items-center self-stretch bg-[#000] w-full overflow-hidden"
                style={{
                    padding: "6.25rem 3.5rem",
                    gap: "6.25rem",
                }}
            >
                <div
                    className="w-full flex flex-col"
                    style={{ gap: "6.25rem" }}
                >
                    {/* Top Split Color Heading */}
                    <h2
                        style={{
                            fontFeatureSettings: "'liga' off, 'clig' off",
                            fontFamily:
                                'var(--Font-family-Heading, "Plus Jakarta Sans", sans-serif)',
                            fontSize: "var(--Font-size-Heading-1, 2.5rem)",
                            fontStyle: "normal",
                            fontWeight: 600,
                            lineHeight: "var(--Line-height-Heading-1, 3rem)",
                            letterSpacing: "-0.03125rem",
                        }}
                    >
                        <span
                            style={{
                                color: "var(--Light-Border-Text-PrimaryInverse, #F9F9F9)",
                            }}
                        >
                            <TextReveal
                                as="span"
                                text="Explore our music catalogue across multiple categories,"
                                effect="mask"
                                split="words"
                            />{" "}
                        </span>
                        <span style={{ color: "#969696" }}>
                            <TextReveal
                                as="span"
                                text="from original songs and film soundtracks to devotional, folk and cultural music."
                                effect="fade"
                                split="words"
                                delay={0.14}
                            />
                        </span>
                    </h2>

                    {/* Draggable Horizontal Slider */}
                    <div
                        ref={sliderRef}
                        data-lenis-prevent-horizontal
                        onTouchStart={() => setHasDragged(false)}
                        onMouseDown={handleMouseDown}
                        onMouseLeave={handleMouseLeave}
                        onMouseUp={handleMouseUp}
                        onMouseMove={handleMouseMove}
                        className={`flex items-start w-full overflow-x-auto select-none no-scrollbar ${isDown ? "cursor-grabbing" : "cursor-grab"
                            }`}
                        style={{
                            gap: "1.5rem",
                            scrollbarWidth: "none",
                            msOverflowStyle: "none",
                        }}
                    >
                        {CATALOGUE_SLIDES.map((slide) => (
                            <a
                                key={slide.id}
                                href={slide.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => handleSlideClick(e, slide.href)}
                                draggable={false}
                                className="flex flex-col items-start shrink-0 group"
                                style={{
                                    width: "46.125rem",
                                    height: "30.3125rem",
                                    gap: "1.25rem",
                                }}
                            >
                                {/* Thumbnail Image Wrapper */}
                                <div className="w-full flex-1 overflow-hidden rounded-[0.5rem] bg-[#1A1A1A]">
                                    <img
                                        src={slide.image}
                                        alt={slide.label}
                                        draggable={false}
                                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                                    />
                                </div>

                                {/* Bottom Row: Logo + Category Label */}
                                <div className="flex items-center" style={{ gap: "0.625rem" }}>
                                    <img
                                        src="/images/music-audio/logo.png"
                                        alt="Suman Music India"
                                        draggable={false}
                                        className="w-7 h-7 rounded-full object-contain shrink-0"
                                    />
                                    <span
                                        className="text-white"
                                        style={{
                                            fontFeatureSettings: "'liga' off, 'clig' off",
                                            fontFamily:
                                                'var(--Font-family-Body, "Plus Jakarta Sans", sans-serif)',
                                            fontSize: "1rem",
                                            fontStyle: "normal",
                                            fontWeight: 600,
                                            lineHeight: "1.5rem",
                                        }}
                                    >
                                        {slide.label}
                                    </span>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* ==================== 4. HOW THIS WORKS SECTION ==================== */}
            <section
                className="music-pad flex flex-col items-center bg-white w-full"
                style={{
                    padding: "6.25rem var(--Spacing-56, 3.5rem)",
                    gap: "6.25rem",
                }}
            >
                {/* Main Heading Container */}
                <div
                    className="flex flex-col items-center self-stretch"
                    style={{ gap: "var(--Spacing-4, 0.25rem)" }}
                >
                    <span
                        className="uppercase"
                        style={{
                            color: "var(--Light-Border-Text-Secondary, #969696)",
                            textAlign: "center",
                            fontFeatureSettings: "'liga' off, 'clig' off",
                            fontFamily:
                                'var(--Font-family-Heading, "Plus Jakarta Sans", sans-serif)',
                            fontSize: "var(--Font-size-Tiny, 0.875rem)",
                            fontStyle: "normal",
                            fontWeight: 600,
                            lineHeight: "var(--Line-height-Tiny, 1.25rem)",
                        }}
                    >
                        HOW THIS WORKS
                    </span>

                    <h2
                        style={{
                            color: "#000",
                            textAlign: "center",
                            fontFeatureSettings: "'liga' off, 'clig' off",
                            fontFamily:
                                'var(--Font-family-Heading, "Plus Jakarta Sans", sans-serif)',
                            fontSize: "var(--Font-size-Heading-1, 2.5rem)",
                            fontStyle: "normal",
                            fontWeight: 600,
                            lineHeight: "var(--Line-height-Heading-1, 3rem)",
                            letterSpacing: "-0.03125rem",
                        }}
                    >
                        <TextReveal as="span" text="From Creation to Connection." effect="mask" split="words" />
                    </h2>
                </div>

                {/* 4-Column Cards Grid (2rem gap between cards) */}
                <div
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 w-full"
                    style={{ gap: "2rem" }}
                >
                    {HOW_IT_WORKS_STEPS.map((step) => (
                        <div
                            key={step.id}
                            className="flex flex-col justify-between items-start self-stretch justify-self-stretch row-span-1 col-span-1"
                            style={{
                                paddingBottom: "var(--Spacing-12, 0.75rem)",
                                minHeight: "13.75rem",
                            }}
                        >
                            {/* Top Left Icon (3.5rem x 3.5rem) */}
                            <img
                                src={step.icon}
                                alt={step.title}
                                style={{
                                    width: "3.5rem",
                                    height: "3.5rem",
                                }}
                                className="object-contain shrink-0"
                            />

                            {/* Bottom Text Wrapper */}
                            <div
                                className="flex flex-col items-start self-stretch"
                                style={{ gap: "var(--Spacing-8, 0.5rem)" }}
                            >
                                <h3
                                    style={{
                                        color: "#1A1A1A",
                                        fontFeatureSettings: "'liga' off, 'clig' off",
                                        fontFamily: 'var(--Font-family-Heading, "Inter", sans-serif)',
                                        fontSize: "var(--Font-size-Heading-4, 1.25rem)",
                                        fontStyle: "normal",
                                        fontWeight: 600,
                                        lineHeight: "var(--Line-height-Heading-4, 1.75rem)",
                                    }}
                                >
                                    {step.title}
                                </h3>

                                <p
                                    style={{
                                        color: "var(--Light-Border-Text-Secondary, #969696)",
                                        fontFeatureSettings: "'liga' off, 'clig' off",
                                        fontFamily:
                                            'var(--Font-family-Body, "Plus Jakarta Sans", sans-serif)',
                                        fontSize: "var(--Font-size-Small, 1rem)",
                                        fontStyle: "normal",
                                        fontWeight: 400,
                                        lineHeight: "var(--Line-height-Small, 1.5rem)",
                                    }}
                                >
                                    {step.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ==================== 5. BOTTOM CTA SECTION ==================== */}
            <section className="w-full flex justify-center bg-[#F9F9F9]">
                <div
                    className="music-pad flex flex-col md:flex-row justify-between items-start md:items-center w-full bg-[#F9F9F9]"
                    style={{
                        padding: "3.5rem var(--Spacing-56, 3.5rem)",
                        gap: "6.25rem",
                    }}
                >
                    {/* Left Column: Heading & Subheading */}
                    <div
                        className="flex flex-col items-start flex-1"
                        style={{ gap: "0.75rem" }}
                    >
                        <h2
                            style={{
                                color: "#000",
                                fontFeatureSettings: "'liga' off, 'clig' off",
                                fontFamily:
                                    'var(--Font-family-Heading, "Plus Jakarta Sans", sans-serif)',
                                fontSize: "var(--Font-size-Heading-1, 2.5rem)",
                                fontStyle: "normal",
                                fontWeight: 600,
                                lineHeight: "var(--Line-height-Heading-1, 3rem)",
                                letterSpacing: "-0.03125rem",
                            }}
                        >
                            <TextReveal as="span" text="Have a Sound or" effect="mask" split="words" /> <br />
                            <TextReveal as="span" text="Story in Mind?" effect="mask" split="words" delay={0.12} />
                        </h2>

                        <p
                            style={{
                                color: "var(--Light-Border-Text-Secondary, #969696)",
                                fontFeatureSettings: "'liga' off, 'clig' off",
                                fontFamily:
                                    'var(--Font-family-Body, "Plus Jakarta Sans", sans-serif)',
                                fontSize: "var(--Font-size-Small, 1rem)",
                                fontStyle: "normal",
                                fontWeight: 400,
                                lineHeight: "var(--Line-height-Small, 1.5rem)",
                            }}
                        >
                            Let&apos;s create something memorable through music, sound and
                            collaboration.
                        </p>
                    </div>

                    {/* Right Column: Discuss a Project Button */}
                    <Link href="/contact/form?type=general"
                        
                        className="shrink-0 hover:opacity-95 transition-opacity cursor-pointer"
                        style={{
                            display: "flex",
                            height: "3rem",
                            padding: "0 var(--Spacing-16, 1rem)", // Spacing/16 on left & right from Figma button inspection
                            justifyContent: "center",
                            alignItems: "center",
                            gap: "0.5rem",
                            borderRadius: "var(--Corner-radius-4, 0.25rem)",
                            background:
                                "linear-gradient(0deg, var(--BrandPrimary-800, #8F6C1A) 0%, var(--BrandPrimary-800, #8F6C1A) 100%), var(--Fill-Warning-strong-2, #8F6C1A)",
                        }}
                    >
                        <span
                            style={{
                                color: "var(--Text-Inverse-strong, #FFF)",
                                textAlign: "center",
                                fontFeatureSettings: "'liga' off, 'clig' off",
                                fontFamily: 'var(--Font-family-Body, "Inter", sans-serif)',
                                fontSize: "var(--Font-size-Small, 1rem)",
                                fontStyle: "normal",
                                fontWeight: 600,
                                lineHeight: "var(--Line-height-Small, 1.5rem)",
                            }}
                        >
                            Discuss a Project
                        </span>

                        {/* Arrow Up Right (1.25rem x 1.25rem) */}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            style={{
                                width: "1.25rem",
                                height: "1.25rem",
                                flexShrink: 0,
                            }}
                        >
                            <path
                                d="M5.83331 14.1667L14.1666 5.83334"
                                stroke="white"
                                strokeWidth="1.67"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M6.66669 5.83334H14.1667V13.3333"
                                stroke="white"
                                strokeWidth="1.67"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </Link>
                </div>
            </section>
            <NewsBlogsSection
                eyebrow={cmsPage?.newsSection?.eyebrow}
                heading={cmsPage?.newsSection?.heading}
                cta={cmsPage?.newsSection?.cta}
                articles={newsArticles}
            />
            <PreFooterBanner type={2} />
        </main>
    )}</LocalizedContent>;
}
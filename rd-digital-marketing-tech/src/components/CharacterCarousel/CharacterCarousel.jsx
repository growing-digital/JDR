
import React, { useEffect, useRef, useState } from "react";
import "./CharacterCarousel.css";

const characters = [
  {
    name: "The Visionary",
    role: "Creative Director",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=700",
  },
  {
    name: "The Creator",
    role: "Digital Artist",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=700",
  },
  {
    name: "The Explorer",
    role: "Brand Strategist",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=700",
  },
  {
    name: "The Innovator",
    role: "Technology Specialist",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=700",
  },
  {
    name: "The Artist",
    role: "Visual Designer",
    image:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=700",
  },
  {
    name: "The Creator",
    role: "Digital Developer",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700",
  },
];

export default function CharacterCarousel({
  speed = 1,
  scale = 1,
  opacity = 1,
  hue = 0,
  saturation = 1,
  brightness = 1,
}) {
  const trackRef = useRef(null);
  const animationRef = useRef(null);
  const positionRef = useRef(0);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const startPosition = useRef(0);
  const [paused, setPaused] = useState(false);

  const move = (amount) => {
    const track = trackRef.current;
    if (!track) return;

    positionRef.current += amount;
    track.scrollLeft = positionRef.current;
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let frame;

    const animate = () => {
      if (!paused && !isDragging.current) {
        positionRef.current += 0.35 * speed;

        const halfWidth = track.scrollWidth / 2;

        if (positionRef.current >= halfWidth) {
          positionRef.current = 0;
        }

        track.scrollLeft = positionRef.current;
      }

      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);

    animationRef.current = frame;

    return () => cancelAnimationFrame(frame);
  }, [paused, speed]);

  const handlePointerDown = (event) => {
    const track = trackRef.current;
    if (!track) return;

    isDragging.current = true;
    startX.current = event.clientX;
    startPosition.current = track.scrollLeft;

    track.setPointerCapture?.(event.pointerId);
    track.classList.add("is-dragging");
  };

  const handlePointerMove = (event) => {
    if (!isDragging.current || !trackRef.current) return;

    const distance = event.clientX - startX.current;

    positionRef.current = startPosition.current - distance;
    trackRef.current.scrollLeft = positionRef.current;
  };

  const handlePointerUp = () => {
    isDragging.current = false;
    trackRef.current?.classList.remove("is-dragging");
  };

  const handleWheel = (event) => {
    const track = trackRef.current;
    if (!track) return;

    if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
      event.preventDefault();
      move(event.deltaY);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight") move(260);
    if (event.key === "ArrowLeft") move(-260);
  };

  return (
    <section
      className="character-section"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="character-heading">
        <span className="character-eyebrow">
          MEET THE CREATIVE WORLD
        </span>

        <h2>
          Different minds.
          <br />
          <span>One vision.</span>
        </h2>

        <p>
          A collection of creative perspectives, ideas and personalities
          shaping the future of digital experiences.
        </p>
      </div>

      <div className="character-carousel-shell">
        <div
          className="character-filmstrip"
          ref={trackRef}
          tabIndex={0}
          role="region"
          aria-label="Character filmstrip. Use arrow keys to navigate."
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onWheel={handleWheel}
          onKeyDown={handleKeyDown}
        >
          {[...characters, ...characters].map((character, index) => (
            <article
              className="character-card"
              key={`${character.name}-${index}`}
              style={{
                "--card-scale": scale,
                "--card-opacity": opacity,
                "--card-hue": `${hue}deg`,
                "--card-saturation": saturation,
                "--card-brightness": brightness,
              }}
            >
              <div className="character-image-wrap">
                <img
                  src={character.image}
                  alt={character.name}
                  draggable="false"
                  loading="lazy"
                />

                <div className="character-overlay">
                  <span>{String(index % characters.length + 1).padStart(2, "0")}</span>
                  <h3>{character.name}</h3>
                  <p>{character.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="character-controls">
          <span>DRAG TO EXPLORE</span>

          <div className="character-arrows">
            <button
              type="button"
              aria-label="Previous characters"
              onClick={() => move(-320)}
            >
              ←
            </button>

            <button
              type="button"
              aria-label="Next characters"
              onClick={() => move(320)}
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

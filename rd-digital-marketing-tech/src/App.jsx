import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  ArrowDown,
  ArrowUpRight,
  Menu,
  X,
  Sparkles,
  TrendingUp,
  Code2,
  Smartphone,
  Bot,
  Check,
  MoveUpRight,
  Mail,
  MapPin,
  Send,
  Zap,
  Target,
  Layers3,
  ShieldCheck,
  Instagram,
  Linkedin,
  Facebook,
  Globe,
  ChevronRight,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import CharacterCarousel from "./components/CharacterCarousel/CharacterCarousel";

import "./styles.css";

// --------------------------------------------------
// CONFIGURATION
// --------------------------------------------------

const COMPANY_NAME = "JDR Digital Solutions";
// Replace this with your actual business email.
const COMPANY_EMAIL = "YOUR_EMAIL@example.com";

const COMPANY_LOCATION = "Tamil Nadu, India";

const TOTAL_FRAMES = 300;

const FRAME_PATH = (number) =>
  `${import.meta.env.BASE_URL}frames/frame-${String(number).padStart(3, "0")}.webp`;

// --------------------------------------------------
// ANIMATION VARIANTS
// --------------------------------------------------

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const revealCard = {
  hidden: {
    opacity: 0,
    y: 45,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};


// --------------------------------------------------
// LOADING SCREEN
// --------------------------------------------------

function Loader({ progress }) {
  return (
    <motion.div
      className="loader-screen"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: {
          duration: 0.8,
          ease: "easeInOut",
        },
      }}
    >
      <div className="loader-orbit orbit-one" />
      <div className="loader-orbit orbit-two" />

      <div className="loader-content">
        <div className="brand-mark loader-mark">
          <Zap size={25} />
        </div>

        <p className="loader-kicker">
          INDEPENDENT DIGITAL GROWTH PARTNER
        </p>

        <h2>{COMPANY_NAME}</h2>

        <div className="loader-track">
          <motion.div
            className="loader-fill"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.2 }}
          />
        </div>

        <div className="loader-meta">
          <span>Preparing experience</span>
          <span>{Math.round(progress)}%</span>
        </div>
      </div>

      <div className="loader-bottom">
        <span>DESIGN</span>
        <span>TECHNOLOGY</span>
        <span>GROWTH</span>
      </div>
    </motion.div>
  );
}


// --------------------------------------------------
// NAVIGATION
// --------------------------------------------------

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigation = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#contact" },
  ];

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="header-inner page-wrap">

        <a
          href="#home"
          className="brand"
          onClick={closeMenu}
          aria-label="JDR Booming Digital Solutions home"
        >
          <span className="brand-symbol">
            <Zap size={21} />
          </span>

          <span className="brand-name">
            <strong>JDR</strong>
            <small> DIGITAL SOLUTIONS</small>
          </span>
        </a>

        <nav
          className={`desktop-nav ${menuOpen ? "nav-open" : ""}`}
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}

          <a
            href="#contact"
            className="nav-cta"
            onClick={closeMenu}
          >
            Let's Talk
            <ArrowUpRight size={16} />
          </a>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>
    </header>
  );
}


// --------------------------------------------------
// SCROLL SEQUENCE HERO
// --------------------------------------------------

function SequenceHero({ reducedMotion }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const frameRef = useRef(0);
  const animationRef = useRef(null);

  const [scrollProgress, setScrollProgress] = useState(0);

  const drawFrame = useCallback((frameNumber) => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const context = canvas.getContext("2d");

    if (!context) return;

    const images = imagesRef.current;

    const image =
      images[frameNumber] ||
      images.find((item) => item && item.complete && item.naturalWidth);

    if (!image || !image.complete || !image.naturalWidth) {
      return;
    }

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    if (
      canvas.width !== Math.round(width * dpr) ||
      canvas.height !== Math.round(height * dpr)
    ) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    }

    context.setTransform(dpr, 0, 0, dpr, 0, 0);

    context.clearRect(0, 0, width, height);

    const imageRatio = image.width / image.height;
    const canvasRatio = width / height;

    let drawWidth;
    let drawHeight;

    if (imageRatio > canvasRatio) {
      drawHeight = height;
      drawWidth = height * imageRatio;
    } else {
      drawWidth = width;
      drawHeight = width / imageRatio;
    }

   const isMobile = window.innerWidth <= 600;

const x = (width - drawWidth) / 2;

// Slightly reposition the visual on mobile.
const y = isMobile
  ? (height - drawHeight) * 0.35
  : (height - drawHeight) / 2;
  
    context.drawImage(
      image,
      x,
      y,
      drawWidth,
      drawHeight
    );
  }, []);

 
useEffect(() => {
  let cancelled = false;

  const images = [];

  for (let i = 1; i <= TOTAL_FRAMES; i++) {
    const image = new Image();
    const frameIndex = i - 1;

    image.onload = () => {
      // Redraw when the currently selected frame finishes loading.
      if (!cancelled && frameRef.current === frameIndex) {
        drawFrame(frameIndex);
      }
    };

    image.onerror = () => {
      console.error("Failed to load hero frame:", image.src);
    };

    images.push(image);
    image.src = FRAME_PATH(i);
  }

  imagesRef.current = images;

  const handleResize = () => {
    drawFrame(frameRef.current);
  };

  window.addEventListener("resize", handleResize);

  // Draw the first frame if it is already available.
  if (images[0]?.complete && images[0]?.naturalWidth) {
    drawFrame(0);
  }

  return () => {
    cancelled = true;

    window.removeEventListener("resize", handleResize);

    images.forEach((image) => {
      image.onload = null;
      image.onerror = null;
    });

    imagesRef.current = [];
  };
}, [drawFrame]);

  useEffect(() => {
    if (reducedMotion) {
      drawFrame(0);
      return;
    }

    let ticking = false;

    const updateSequence = () => {
      if (!sectionRef.current) {
        ticking = false;
        return;
      }

      const section = sectionRef.current;
      const rect = section.getBoundingClientRect();

      const scrollableDistance =
        section.offsetHeight - window.innerHeight;

      const travelled = Math.max(
        0,
        Math.min(-rect.top, scrollableDistance)
      );

      const progress =
        scrollableDistance > 0
          ? travelled / scrollableDistance
          : 0;

      const frameNumber = Math.min(
        TOTAL_FRAMES - 1,
        Math.floor(progress * (TOTAL_FRAMES - 1))
      );

      if (frameNumber !== frameRef.current) {
        frameRef.current = frameNumber;
        drawFrame(frameNumber);
      }

      setScrollProgress(progress * 100);

      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateSequence);
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    updateSequence();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);

      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [drawFrame, reducedMotion]);

  return (
    <section
      className="sequence-section"
      id="home"
      ref={sectionRef}
    >
      <div className="sequence-sticky">

        <canvas
          ref={canvasRef}
          className="sequence-canvas"
          aria-hidden="true"
        />

        <div className="sequence-shade" />

        <div className="hero-wrap page-wrap">

          <motion.div
            className="hero-copy"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >

            <motion.div
              className="hero-topline"
              variants={fadeUp}
            >
              <span className="eyebrow-dot" />

              <span>
                INDEPENDENT DIGITAL GROWTH PARTNER
              </span>

              <span className="hero-topline-line" />
            </motion.div>

            <motion.div
              className="hero-heading-wrap"
              variants={fadeUp}
            >
              <span className="hero-index">01 / 05</span>

              <h1>
                We turn bold ideas into{" "}
                <span>digital impact.</span>
              </h1>
            </motion.div>

            <motion.p
              className="hero-description"
              variants={fadeUp}
            >
              We combine creative thinking, smart technology,
              and digital strategy to help businesses build
              stronger brands and achieve meaningful growth.
            </motion.p>

            <motion.div
              className="hero-actions"
              variants={fadeUp}
            >
              <a
                href="#contact"
                className="button button-primary hero-primary-btn"
              >
                Start a project
                <ArrowUpRight size={18} />
              </a>

              <a
                href="#services"
                className="button button-ghost hero-secondary-btn"
              >
                Explore services
                <ArrowDown size={17} />
              </a>
            </motion.div>

            <motion.div
              className="hero-bottom-info"
              variants={fadeUp}
            >
              <div className="hero-proof">
                <span className="proof-line" />
                <span>CREATIVE THINKING. REAL RESULTS.</span>
              </div>

              <div className="hero-location">
                <MapPin size={14} />
                <span>{COMPANY_LOCATION}</span>
              </div>
            </motion.div>

          </motion.div>

          <div className="hero-side-note">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={16} />
          </div>

          <div className="scroll-progress">
            <span
              style={{
                height: `${scrollProgress}%`,
              }}
            />
          </div>

        </div>

        <div className="hero-bottom page-wrap">
          <span>JDR  DIGITAL SOLUTIONS</span>
          <span>IDEAS INTO DIGITAL REALITY</span>
        </div>

      </div>
    </section>
  );
}


// --------------------------------------------------
// SERVICES
// --------------------------------------------------

const services = [
  {
    number: "01",
    title: "Digital Marketing",
    description:
      "Build a stronger online presence with digital strategies designed to attract the right audience and generate business opportunities.",
    icon: TrendingUp,
    tags: [
      "SEO",
      "Social Media",
      "Paid Advertising",
      "Content Strategy",
    ],
  },
  {
    number: "02",
    title: "Website Development",
    description:
      "Create modern, responsive, and high-performing websites that communicate your brand and turn visitors into customers.",
    icon: Code2,
    tags: [
      "Business Websites",
      "E-commerce",
      "Web Applications",
      "UI / UX",
    ],
  },
  {
    number: "03",
    title: "App Development",
    description:
      "Bring your ideas to mobile with functional, intuitive, and scalable applications built around your business needs.",
    icon: Smartphone,
    tags: [
      "Android Apps",
      "iOS Applications",
      "Custom Features",
      "Maintenance",
    ],
  },
  {
    number: "04",
    title: "AI Chatbots",
    description:
      "Make customer interactions smarter with AI-powered chat experiences that help answer questions and automate workflows.",
    icon: Bot,
    tags: [
      "AI Automation",
      "Customer Support",
      "Lead Capture",
      "Chat Integration",
    ],
  },
];

function Services() {
  return (
    <section
      className="services-section section-pad"
      id="services"
    >
      <div className="page-wrap">

        <motion.div
          className="section-heading"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
        >
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            WHAT WE DO
          </span>

          <div className="section-heading-row">
            <h2>
              Digital solutions.
              <br />
              <span>Real-world results.</span>
            </h2>

            <p>
              From your first digital presence to your next
              big idea, we create solutions that move
              your business forward.
            </p>
          </div>
        </motion.div>

        <motion.div
          className="services-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <motion.article
                className="service-card"
                key={service.number}
                variants={revealCard}
                whileHover={{ y: -8 }}
              >
                <div className="service-card-top">
                  <span className="service-number">
                    {service.number}
                  </span>

                  <div className="service-icon">
                    <Icon size={25} strokeWidth={1.7} />
                  </div>

                  <ArrowUpRight
                    className="card-arrow"
                    size={21}
                  />
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <ul>
                  {service.tags.map((tag) => (
                    <li key={tag}>
                      <Check size={14} />
                      {tag}
                    </li>
                  ))}
                </ul>

              </motion.article>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}


// --------------------------------------------------
// ABOUT
// --------------------------------------------------

function About() {
  const points = [
    {
      icon: Target,
      title: "Direct collaboration",
      description:
        "Work closely with the people building your solution.",
    },
    {
      icon: Layers3,
      title: "Solutions shaped around you",
      description:
        "Every project starts with your goals and requirements.",
    },
    {
      icon: ShieldCheck,
      title: "Quality beyond launch day",
      description:
        "We focus on reliable solutions that support long-term growth.",
    },
  ];

  return (
    <section
      className="about-section section-pad"
      id="about"
    >
      <div className="page-wrap about-grid">

        <motion.div
          className="about-art"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="art-glow" />

          <div className="art-ring ring-a" />
          <div className="art-ring ring-b" />

          <div className="art-center">
            <Zap size={54} />
            <span>JDR</span>
          </div>

          <div className="float-chip chip-one">
            <Sparkles size={16} />
            <span>Digital Innovation</span>
          </div>

          <div className="float-chip chip-two">
            <TrendingUp size={17} />
            <span>Business Growth</span>
          </div>

          <div className="float-chip chip-three">
            <Code2 size={17} />
            <span>Creative Technology</span>
          </div>
        </motion.div>

        <motion.div
          className="about-copy"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          <motion.span
            className="eyebrow"
            variants={fadeUp}
          >
            <span className="eyebrow-dot" />
            ABOUT JDR
          </motion.span>

          <motion.h2 variants={fadeUp}>
            More than a digital agency.
            <br />
            <span>Your growth partner.</span>
          </motion.h2>

          <motion.p
            className="about-lead"
            variants={fadeUp}
          >
            {COMPANY_NAME} is an independent digital solutions
            company focused on helping businesses build,
            improve, and grow in the digital world.
          </motion.p>

          <motion.p variants={fadeUp}>
            We bring together technology, creativity, and
            strategic thinking to create digital experiences
            that are practical, effective, and built around
            real business goals.
          </motion.p>

          <motion.div
            className="about-points"
            variants={staggerContainer}
          >
            {points.map((point) => {
              const Icon = point.icon;

              return (
                <motion.div
                  className="about-point"
                  key={point.title}
                  variants={fadeUp}
                >
                  <div className="about-point-icon">
                    <Icon size={19} />
                  </div>

                  <div>
                    <h4>{point.title}</h4>
                    <p>{point.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.a
            href="#contact"
            className="text-link"
            variants={fadeUp}
          >
            Let's work together
            <ArrowUpRight size={18} />
          </motion.a>

        </motion.div>

      </div>
    </section>
  );
}


// --------------------------------------------------
// CHARACTER CAROUSEL SECTION
// --------------------------------------------------

function CharacterShowcase() {
  return (
    <section className="character-section">
      <div className="page-wrap character-heading">
        <span className="eyebrow">
          <span className="eyebrow-dot" />
          OUR CREATIVE WORLD
        </span>

        <h2>
          Ideas deserve
          <br />
          <span>to stand out.</span>
        </h2>

        <p>
          Creative experiences and digital storytelling
          that make brands memorable.
        </p>
      </div>

      <div className="character-carousel">
        <CharacterCarousel
          speed={1}
          scale={1}
          opacity={1}
          hue={0}
          saturation={1}
          brightness={1}
        />
      </div>
    </section>
  );
}


// --------------------------------------------------
// OUR PROCESS
// --------------------------------------------------

const processSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We understand your business, audience, challenges, and goals before planning the solution.",
    icon: Target,
  },
  {
    number: "02",
    title: "Strategize",
    description:
      "We develop a clear plan, define the direction, and choose the right tools and approach.",
    icon: Layers3,
  },
  {
    number: "03",
    title: "Create",
    description:
      "We bring the idea to life through thoughtful design, development, and implementation.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Grow",
    description:
      "We launch, review, improve, and help your digital solution evolve with your business.",
    icon: TrendingUp,
  },
];

function Process() {
  return (
    <section
      className="process-section section-pad"
      id="process"
    >
      <div className="page-wrap">

        <motion.div
          className="section-heading"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            HOW WE WORK
          </span>

          <div className="section-heading-row">
            <h2>
              From first idea
              <br />
              <span>to lasting impact.</span>
            </h2>

            <p>
              A clear, collaborative process keeps every
              project moving in the right direction.
            </p>
          </div>
        </motion.div>

        <motion.div
          className="process-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {processSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.article
                className="process-item"
                key={step.number}
                variants={revealCard}
              >
                <div className="process-number">
                  <span>{step.number}</span>

                  <div className="process-icon">
                    <Icon size={23} />
                  </div>
                </div>

                {index !== processSteps.length - 1 && (
                  <div className="process-line" />
                )}

                <h3>{step.title}</h3>

                <p>{step.description}</p>
              </motion.article>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}


// --------------------------------------------------
// CALL TO ACTION
// --------------------------------------------------

function CallToAction() {
  return (
    <section className="cta-section">
      <div className="cta-glow" />

      <motion.div
        className="page-wrap cta-inner"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="eyebrow">
          <span className="eyebrow-dot" />
          HAVE AN IDEA?
        </span>

        <h2>
          Let's build something
          <br />
          <span>that moves you forward.</span>
        </h2>

        <p>
          Your next big opportunity could start with
          one conversation.
        </p>

        <a
          href="#contact"
          className="button button-primary"
        >
          Start a conversation
          <ArrowUpRight size={18} />
        </a>
      </motion.div>
    </section>
  );
}


// --------------------------------------------------
// CONTACT
// --------------------------------------------------

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    budget: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `New project enquiry from ${formData.name}`
    );

    const body = encodeURIComponent(
      `Hello ${COMPANY_NAME},

I would like to discuss a project.

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Service: ${formData.service}
Budget: ${formData.budget}

Project Details:
${formData.message}

Thank you.`
    );

    const mailtoUrl =
      `mailto:${COMPANY_EMAIL}?subject=${subject}&body=${body}`;

    window.location.href = mailtoUrl;

    setSubmitted(true);
  };

  return (
    <section
      className="contact-section section-pad"
      id="contact"
    >
      <div className="page-wrap">

        <motion.div
          className="contact-heading"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            LET'S CONNECT
          </span>

          <h2>
            Have a project
            <br />
            <span>in mind?</span>
          </h2>

          <p>
            Tell us what you're planning. Let's explore
            how we can bring your idea to life.
          </p>
        </motion.div>

        <div className="contact-grid">

          {/* CONTACT INFORMATION */}

          <motion.div
            className="contact-info-panel"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="contact-info-top">
              <span className="contact-mini-label">
                GET IN TOUCH
              </span>

              <h3>
                Let's make
                <br />
                things happen.
              </h3>

              <p>
                Whether you have a clear plan or just an idea,
                we're ready to hear from you.
              </p>
            </div>

            <div className="contact-info-items">

              <a
                href={`mailto:${COMPANY_EMAIL}`}
                className="contact-info-card"
              >
                <span className="contact-info-icon">
                  <Mail size={20} />
                </span>

                <span>
                  <small>EMAIL US</small>
                  <strong>{COMPANY_EMAIL}</strong>
                </span>

                <ArrowUpRight
                  className="contact-info-arrow"
                  size={19}
                />
              </a>

              <div className="contact-info-card">
                <span className="contact-info-icon">
                  <MapPin size={20} />
                </span>

                <span>
                  <small>OUR LOCATION</small>
                  <strong>{COMPANY_LOCATION}</strong>
                </span>
              </div>

              <div className="contact-info-card">
                <span className="contact-info-icon">
                  <Globe size={20} />
                </span>

                <span>
                  <small>WHAT WE DO</small>
                  <strong>Digital Solutions & Technology</strong>
                </span>
              </div>

            </div>

            <div className="contact-info-bottom">
              <span className="contact-social-line">
                LET'S CONNECT
              </span>

              <div className="contact-socials">
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                >
                  <Instagram size={18} />
                </a>

                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>

                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                >
                  <Facebook size={18} />
                </a>
              </div>
            </div>

          </motion.div>


          {/* CONTACT FORM */}

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="form-heading">
              <span className="contact-mini-label">
                PROJECT ENQUIRY
              </span>

              <h3>Tell us about your project.</h3>

              <p>
                Fill in the details below and we'll
                get back to you.
              </p>
            </div>

            <div className="form-row">

              <div className="form-field">
                <label htmlFor="contact-name">
                  Your name *
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">
                  Email address *
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>

            <div className="form-row">

              <div className="form-field">
                <label htmlFor="contact-phone">
                  Phone number
                </label>

                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  placeholder="Your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-service">
                  Service required *
                </label>

                <select
                  id="contact-service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                >
                  <option value="">
                    Select a service
                  </option>

                  <option value="Digital Marketing">
                    Digital Marketing
                  </option>

                  <option value="Website Development">
                    Website Development
                  </option>

                  <option value="App Development">
                    App Development
                  </option>

                  <option value="AI Chatbots">
                    AI Chatbots
                  </option>

                  <option value="Other">
                    Other
                  </option>
                </select>
              </div>

            </div>

            <div className="form-field">
              <label htmlFor="contact-budget">
                Estimated budget
              </label>

              <select
                id="contact-budget"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
              >
                <option value="">
                  Select your budget
                </option>

                <option value="Below ₹10,000">
                  Below ₹10,000
                </option>

                <option value="₹10,000 – ₹25,000">
                  ₹10,000 – ₹25,000
                </option>

                <option value="₹25,000 – ₹50,000">
                  ₹25,000 – ₹50,000
                </option>

                <option value="₹50,000 – ₹1,00,000">
                  ₹50,000 – ₹1,00,000
                </option>

                <option value="Above ₹1,00,000">
                  Above ₹1,00,000
                </option>

                <option value="Not decided yet">
                  Not decided yet
                </option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">
                Tell us about your project *
              </label>

              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="Share your idea, requirements, or project goals..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="button button-primary form-submit"
            >
              {submitted ? "Open email again" : "Send enquiry"}

              <Send size={17} />
            </button>

            <p className="form-note">
              <ShieldCheck size={15} />
              Your information will only be used to respond
              to your enquiry.
            </p>

            <p className="form-privacy">
              Submitting this form opens your default email
              application with your enquiry prepared.
            </p>

          </motion.form>

        </div>

      </div>
    </section>
  );
}


// --------------------------------------------------
// FOOTER
// --------------------------------------------------

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="page-wrap">

        <div className="footer-main">

          <div className="footer-brand-area">
            <a
              href="#home"
              className="footer-brand"
            >
              <span className="brand-mark">
                <Zap size={23} />
              </span>

              <span className="brand-name">
                <strong>JDR</strong>
                <small> DIGITAL SOLUTIONS</small>
              </span>
            </a>

            <p>
              Creative thinking, smart technology,
              and digital solutions that help businesses
              move forward.
            </p>
          </div>

          <div className="footer-links-column">
            <h4 className="footer-column-title">
              EXPLORE
            </h4>

            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#about">About us</a>
            <a href="#process">Our process</a>
          </div>

          <div className="footer-links-column">
            <h4 className="footer-column-title">
              SERVICES
            </h4>

            <a href="#services">Digital Marketing</a>
            <a href="#services">Website Development</a>
            <a href="#services">App Development</a>
            <a href="#services">AI Chatbots</a>
          </div>

          <div className="footer-cta-column">
            <h4 className="footer-column-title">
              HAVE A PROJECT?
            </h4>

            <p>
              Let's discuss your next digital idea.
            </p>

            <a
              href="#contact"
              className="footer-cta-button"
            >
              Start a project
              <MoveUpRight size={18} />
            </a>
          </div>

        </div>

        <div className="footer-divider" />

        <div className="footer-bottom">
          <span>
            © {currentYear} {COMPANY_NAME}. All rights reserved.
          </span>

          <span className="footer-location">
            <MapPin size={14} />
            {COMPANY_LOCATION}
          </span>

          <a
            href="#home"
            className="footer-back-top"
          >
            BACK TO TOP
            <ChevronRight size={15} />
          </a>
        </div>

      </div>
    </footer>
  );
}


// --------------------------------------------------
// MAIN APP
// --------------------------------------------------

export default function App() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  const reducedMotion = useReducedMotion();

  useEffect(() => {
    document.body.classList.add("no-scroll");

    let currentProgress = 0;

    const progressInterval = window.setInterval(() => {
      currentProgress += Math.random() * 12;

      if (currentProgress >= 100) {
        currentProgress = 100;
        setProgress(100);

        window.clearInterval(progressInterval);

        window.setTimeout(() => {
          setLoading(false);
          document.body.classList.remove("no-scroll");
        }, 500);
      } else {
        setProgress(currentProgress);
      }
    }, 100);

    return () => {
      window.clearInterval(progressInterval);
      document.body.classList.remove("no-scroll");
    };
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <Loader progress={progress} />
        )}
      </AnimatePresence>

      <Header />

      <main>
        <SequenceHero reducedMotion={reducedMotion} />

        <Services />

        <About />

        <CharacterShowcase />

        <Process />

        <CallToAction />

        <Contact />
      </main>

      <Footer />
    </>
  );
}
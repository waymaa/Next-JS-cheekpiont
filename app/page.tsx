import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <h1 className={styles.heroTitle}>
              Hi, I'm <span className={styles.highlight}>Your Name</span>
            </h1>
            <h2 className={styles.heroSubtitle}>Full Stack Web Developer</h2>
            <p className={styles.heroDescription}>
              I create beautiful, responsive, and user-friendly web applications
              using modern technologies like React, Next.js, and Node.js.
            </p>
            <div className={styles.heroButtons}>
              <Link href="/projects" className={styles.primaryButton}>
                View My Work
              </Link>
              <Link href="/contact" className={styles.secondaryButton}>
                Get In Touch
              </Link>
            </div>
          </div>
          <div className={styles.heroImage}>
            <Image
              src="https://via.placeholder.com/400x400/667eea/ffffff?text=Your+Photo"
              alt="Profile"
              width={400}
              height={400}
              className={styles.profileImage}
              priority
            />
          </div>
        </div>
      </section>

      <section className={styles.skills}>
        <h2 className={styles.sectionTitle}>Skills & Technologies</h2>
        <div className={styles.skillsGrid}>
          <div className={styles.skillCard}>
            <h3>Frontend</h3>
            <p>React, Next.js, TypeScript, HTML, CSS, Tailwind</p>
          </div>
          <div className={styles.skillCard}>
            <h3>Backend</h3>
            <p>Node.js, Express, Python, REST APIs</p>
          </div>
          <div className={styles.skillCard}>
            <h3>Database</h3>
            <p>MongoDB, PostgreSQL, MySQL</p>
          </div>
          <div className={styles.skillCard}>
            <h3>Tools</h3>
            <p>Git, Docker, VS Code, Figma</p>
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <h2>Ready to work together?</h2>
        <p>Let's create something amazing!</p>
        <Link href="/contact" className={styles.ctaButton}>
          Contact Me
        </Link>
      </section>
    </div>
  );
}

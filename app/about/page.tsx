import Image from "next/image";
import styles from "./about.module.css";

export default function About() {
  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <h1 className={styles.title}>About Me</h1>
        <p className={styles.subtitle}>Get to know me better</p>
      </section>

      <section className={styles.content}>
        <div className={styles.imageSection}>
          <Image
            src="https://via.placeholder.com/500x600/667eea/ffffff?text=About+Me"
            alt="About me"
            width={500}
            height={600}
            className={styles.image}
          />
        </div>

        <div className={styles.textSection}>
          <h2>Hello! I'm a passionate web developer</h2>
          <p>
            I specialize in building exceptional digital experiences. Currently,
            I'm focused on building accessible, human-centered products using
            modern web technologies.
          </p>
          <p>
            With a strong foundation in both frontend and backend development,
            I enjoy creating full-stack applications that solve real-world problems.
            I'm constantly learning and staying up-to-date with the latest
            technologies and best practices.
          </p>

          <h3>My Journey</h3>
          <p>
            I started my journey in web development in 2020, and since then,
            I've worked on numerous projects ranging from small business websites
            to complex web applications. Each project has taught me valuable
            lessons and helped me grow as a developer.
          </p>

          <h3>What I Do</h3>
          <ul className={styles.list}>
            <li>Build responsive and performant web applications</li>
            <li>Create intuitive user interfaces with React and Next.js</li>
            <li>Develop RESTful APIs and backend services</li>
            <li>Implement modern design patterns and best practices</li>
            <li>Collaborate with teams to deliver quality products</li>
          </ul>

          <h3>Beyond Coding</h3>
          <p>
            When I'm not coding, you can find me reading tech blogs, contributing
            to open-source projects, or exploring new technologies. I also enjoy
            photography, hiking, and spending time with family and friends.
          </p>
        </div>
      </section>

      <section className={styles.stats}>
        <div className={styles.stat}>
          <h3>50+</h3>
          <p>Projects Completed</p>
        </div>
        <div className={styles.stat}>
          <h3>3+</h3>
          <p>Years Experience</p>
        </div>
        <div className={styles.stat}>
          <h3>30+</h3>
          <p>Happy Clients</p>
        </div>
        <div className={styles.stat}>
          <h3>100%</h3>
          <p>Satisfaction Rate</p>
        </div>
      </section>
    </div>
  );
}


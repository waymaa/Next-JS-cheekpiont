import ProjectCard from "@/components/ProjectCard";
import styles from "./projects.module.css";

export default function Projects() {
  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "A full-stack e-commerce platform with user authentication, product management, shopping cart, and payment integration.",
      image: "https://via.placeholder.com/800x500/667eea/ffffff?text=E-Commerce",
      technologies: ["Next.js", "TypeScript", "MongoDB", "Stripe"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
    },
    {
      title: "Task Management App",
      description:
        "A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
      image: "https://via.placeholder.com/800x500/764ba2/ffffff?text=Task+Manager",
      technologies: ["React", "Node.js", "Socket.io", "PostgreSQL"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
    },
    {
      title: "Weather Dashboard",
      description:
        "A beautiful weather dashboard that displays current weather, forecasts, and historical data with interactive charts and maps.",
      image: "https://via.placeholder.com/800x500/667eea/ffffff?text=Weather+App",
      technologies: ["React", "TypeScript", "Chart.js", "Weather API"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
    },
    {
      title: "Social Media App",
      description:
        "A social media platform with user profiles, posts, comments, likes, and real-time notifications.",
      image: "https://via.placeholder.com/800x500/764ba2/ffffff?text=Social+Media",
      technologies: ["Next.js", "Firebase", "Tailwind CSS"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
    },
    {
      title: "Portfolio Website",
      description:
        "A modern portfolio website with smooth animations, dark mode support, and responsive design.",
      image: "https://via.placeholder.com/800x500/667eea/ffffff?text=Portfolio",
      technologies: ["Next.js", "CSS Modules", "Framer Motion"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
    },
    {
      title: "Blog Platform",
      description:
        "A full-featured blog platform with markdown support, categories, tags, and SEO optimization.",
      image: "https://via.placeholder.com/800x500/764ba2/ffffff?text=Blog+Platform",
      technologies: ["Next.js", "MDX", "Prisma", "PostgreSQL"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
    },
  ];

  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <h1 className={styles.title}>My Projects</h1>
        <p className={styles.subtitle}>
          Here are some of the projects I've worked on recently
        </p>
      </section>

      <section className={styles.projectsGrid}>
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </section>
    </div>
  );
}


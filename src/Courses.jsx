import { useState } from "react";

const COURSES_LIST = [
  {
    id: "html",
    title: "HTML Fundamentals",
    description: "Learn how to create website structures.",
    youtubeId: "qz0aGYrrlhU",
  },
  {
    id: "css",
    title: "CSS & Web Design",
    description: "Learn how to style beautiful websites.",
    youtubeId: "1Rs2ND1ryYc",
  },
  {
    id: "js",
    title: "JavaScript",
    description: "Learn how to add interactivity to web pages.",
    youtubeId: "W6NZfCO5SIk",
  },
  {
    id: "react",
    title: "React Development",
    description: "Learn how to build websites with React.",
    youtubeId: "SqcY0GlETPk",
  },
  {
    id: "node",
    title: "Node.js",
    description: "Learn how to build backend applications.",
    youtubeId: "TlB_eWDSMt4",
  },
  {
    id: "mongodb",
    title: "MongoDB",
    description: "Learn how to store and manage data.",
    youtubeId: "Exc19inojgU",
  },
  {
    id: "git",
    title: "Git",
    description: "Learn how to track changes in your code.",
    youtubeId: "8JJ101D3knE",
  },
  {
    id: "github",
    title: "GitHub",
    description: "Learn how to upload and share your projects.",
    youtubeId: "RGOj5yH7evk",
  },
];

export default function Courses() {
  const [activeCourse, setActiveCourse] = useState(null);

  return (
    <section className="courses-page">
      <div className="courses-header">
        <h1>Explore Our Learning Hub</h1>
        <p>Learn the skills you need to become a professional software developer.</p>
      </div>

      {/* Embedded YouTube Player inside the website */}
      {activeCourse && (
        <div className="player-box">
          <div className="player-top">
            <div>
              <h2>{activeCourse.title}</h2>
              <p>{activeCourse.description}</p>
            </div>
            <button
              type="button"
              className="close-btn"
              onClick={() => setActiveCourse(null)}
            >
              Close Video ✕
            </button>
          </div>

          <div className="video-wrapper">
            <iframe
              src={`https://www.youtube.com/embed/${activeCourse.youtubeId}`}
              title={activeCourse.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}

      <div className="courses-grid">
        {COURSES_LIST.map((course) => (
          <div className="course-card" key={course.id}>
            <h3>{course.title}</h3>
            <p>{course.description}</p>
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                setActiveCourse(course);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              Watch Lessons →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
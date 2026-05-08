import profile from "./assets/profile.png";
export default function Portfolio() {
  const skills = {
    languages: ["Python", "JavaScript", "C++", "C"],
    frontend: ["HTML", "CSS", "React", "Tailwind CSS"],
backend: ["Node.js", "Express.js", "REST APIs", "MongoDB"],
    ai: ["CNN", "YOLO", "Computer Vision", "NLP", "Deep Learning"],
    tools: ["TensorFlow", "Keras", "OpenCV", "Scikit-learn", "Git", "GitHub", "Postman", "Figma"],
  };

  const projects = [
  {
    title: "Full Stack Task Manager",
    tech: "React, Node.js, Express.js, MongoDB",
    description:
      "Built a full-stack task management application with authentication, CRUD operations, and REST API integration.",
  },

  {
    title: "Authentication System",
    tech: "Node.js, Express.js, MongoDB",
    description:
      "Developed secure login and signup functionality using JWT authentication and protected backend routes.",
  },

  {
    title: "Fire Detection System",
    tech: "Python, OpenCV, Machine Learning",
    description:
      "Built a real-time fire detection system using image processing and machine learning techniques.",
  },

  {
    title: "Plant Pest Detection",
    tech: "CNN, TensorFlow",
    description:
      "Developed a deep learning model for identifying plant pests and recommending treatments.",
  },

  {
    title: "AI-Based Mental Health Detection",
    tech: "CNN, Web Development",
    description:
      "Created a facial emotion recognition system integrated with a web interface for real-time analysis.",
  },
];

  const experience = [
    {
      company: "Coral Telecom Limited",
      role: "Software Developer Intern",
      duration: "Jan 2026 – Present",
      points: [
        "Worked on frontend and backend development for telecom applications.",
        "Developed and debugged real-time modules improving system reliability.",
        "Collaborated with team members to optimize workflows and performance.",
      ],
    },
    {
      company: "HCLTech",
      role: "Intern",
      duration: "Jan 2026 – Apr 2026",
      points: [
        "Worked under CTO & Ecosystem (Google COE) program.",
        "Contributed to project-based development and debugging tasks.",
      ],
    },
    {
      company: "CraveTech Info Solutions",
      role: "Web Developer Intern",
      duration: "Oct 2024 – Feb 2025",
      points: [
        "Worked on web application development and UI implementation.",
        "Enhanced frontend features and backend integration.",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans">
     <section className="flex flex-col items-center justify-center text-center px-6 py-24 bg-gradient-to-b from-gray-900 to-black">

  <img
    src={profile}
    alt="Divyanshi Tyagi"
    className="w-44 h-44 rounded-full object-cover border-4 border-white shadow-2xl mb-8"
  />

  <h1 className="text-5xl md:text-7xl font-bold mb-4">
          Divyanshi Tyagi
        </h1>

        <p className="text-xl md:text-2xl text-gray-300 max-w-2xl">
          Software Developer | AI/ML Enthusiast | Frontend Developer
        </p>

        <div className="flex flex-col items-center gap-4 mt-8 text-gray-300">

  <p className="text-lg">
    Haryana | 9871519435
  </p>

  <p className="text-lg">
    tyagidivyanshi900@gmail.com
  </p>

  <a
    href="https://www.linkedin.com/in/divyanshi-tyagi26"
    target="_blank"
    className="text-blue-400 hover:underline"
  >
    LinkedIn Profile
  </a>

  <div className="flex gap-4 mt-4 flex-wrap justify-center">
    <a
      href="mailto:tyagidivyanshi900@gmail.com"
      className="px-6 py-3 bg-white text-black rounded-2xl font-semibold"
    >
      Contact Me
    </a>

    <a
      href="https://www.linkedin.com/in/divyanshi-tyagi26"
      target="_blank"
      className="px-6 py-3 border border-white rounded-2xl"
    >
      LinkedIn
    </a>
  </div>

</div>
         
        
      </section>

      <section className="px-6 md:px-20 py-20">
        <h2 className="text-4xl font-bold mb-8">About Me</h2>

        <div className="bg-gray-900 rounded-3xl p-8">
          <p className="text-gray-300 text-lg leading-8">
            I am a B.Tech Electronics & Communication Engineering student
            passionate about software development, artificial intelligence,
            machine learning, and modern web technologies.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-20 py-20 bg-gray-950">
        <h2 className="text-4xl font-bold mb-12">Skills</h2>

        <div className="grid md:grid-cols-2 gap-8">
          <SkillCard title="Languages" items={skills.languages} />
          <SkillCard title="Frontend" items={skills.frontend} />
          <SkillCard title="Backend" items={skills.backend} />
          <SkillCard title="AI / ML" items={skills.ai} />
          <SkillCard title="Tools & Frameworks" items={skills.tools} />
        </div>
      </section>

      <section className="px-6 md:px-20 py-20">
        <h2 className="text-4xl font-bold mb-12">Experience</h2>

        <div className="space-y-8">
          {experience.map((exp, index) => (
            <div key={index} className="bg-gray-900 rounded-3xl p-8">
              <h3 className="text-2xl font-semibold">{exp.role}</h3>

              <p className="text-gray-400 mt-1">
                {exp.company} • {exp.duration}
              </p>

              <ul className="mt-4 space-y-2 text-gray-300 list-disc list-inside">
                {exp.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 md:px-20 py-20 bg-gray-950">
        <h2 className="text-4xl font-bold mb-12">Projects</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-gray-900 rounded-3xl p-8">
              <h3 className="text-2xl font-semibold mb-4">
                {project.title}
              </h3>

              <p className="text-sm text-gray-400 mb-4">
                {project.tech}
              </p>

              <p className="text-gray-300 leading-7">
                {project.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 md:px-20 py-20">
        <h2 className="text-4xl font-bold mb-12">Education</h2>

        <div className="bg-gray-900 rounded-3xl p-8">
          <h3 className="text-2xl font-semibold">
            B.Tech – Electronics & Communication Engineering
          </h3>

          <p className="text-gray-400 mt-2">
            Deenbandhu Chhotu Ram University • 2022 – 2026
          </p>
        </div>
      </section>
    </div>
  );
}

function SkillCard({ title, items }) {
  return (
    <div className="bg-gray-900 rounded-3xl p-8">
      <h3 className="text-2xl font-semibold mb-6">{title}</h3>

      <div className="flex flex-wrap gap-3">
        {items.map((item, index) => (
          <span
            key={index}
            className="px-4 py-2 bg-black border border-gray-700 rounded-full text-sm"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

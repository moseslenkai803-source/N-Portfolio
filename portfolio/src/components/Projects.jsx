import dashboardImage from "../assets/dashboard.png";
import workspaceImage from "../assets/image-1.jpg";
import skillsImage from "../assets/images-2.jpeg";

function Projects() {
    const projects = [
        {
            title: "Portfolio Website",
            description: "A personal portfolio website built with React to showcase my skills and projects.",
            image: workspaceImage,
            alt: "Coding workspace with large screens",
        },
        {
            title: "SEO Dashboard",
            description: "A reporting dashboard layout for tracking traffic, sessions, channels, and conversion metrics.",
            image: dashboardImage,
            alt: "SEO analytics dashboard report",
        },
        {
            title: "Developer Skills Hub",
            description: "A full-stack learning interface highlighting tools, frameworks, and development categories.",
            image: skillsImage,
            alt: "Full stack web development graphic",
        },
    ];

    return (
        <section id="projects" className="projects-section">
            <div className="container">
                <div className="section-heading" data-reveal="up">
                    <p className="section-label">Projects</p>
                    <h2>Selected work</h2>
                    <p>Here are some of the projects and interface ideas I have worked on.</p>
                </div>
                <div className="project-list">
                    {projects.map((project, index) => (
                        <article
                            className="project-item"
                            data-reveal="up"
                            key={project.title}
                            style={{ "--delay": `${index * 120}ms` }}
                        >
                            <div className="project-image">
                                <img src={project.image} alt={project.alt} />
                            </div>
                            <div className="project-body">
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
       
    );
}
export default Projects;

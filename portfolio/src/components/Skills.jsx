function Skills() {
    return (
    <section id="skills" className="skills">
        <div className="container">
            <div className="section-heading" data-reveal="up">
                <p className="section-label">Skills</p>
                <h2>Tools I use to build</h2>
            </div>
            <div className="skills-grid">
                <div className="skill-category" data-reveal="up" style={{ "--delay": "0ms" }}>
                    <h3>Languages</h3>
                    <p>HTML, CSS, JavaScript, Python</p>
                </div>
                <div className="skill-category" data-reveal="up" style={{ "--delay": "120ms" }}>
                    <h3>Frameworks</h3>
                    <p>React, Django, Node.js</p>
                </div>
                <div className="skill-category" data-reveal="up" style={{ "--delay": "240ms" }}>
                    <h3>Tools</h3>
                    <p>Git, Docker, AWS, PostgreSQL</p>
                </div>
            </div>
        </div>
    </section>   
    );
}
export default Skills;

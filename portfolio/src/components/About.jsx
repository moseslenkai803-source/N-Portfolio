import aboutImage from "../assets/image-1.jpg";

function About() {
    return (
        <section id="about" className="about">
            <div className="container about-grid">
                <div className="section-copy" data-reveal="left">
                    <p className="section-label">About Me</p>
                    <h2>Building websites that feel modern, fast, and easy to use.</h2>
                    <p>
                        I am a passionate frontend developer with experience creating modern web applications.
                        I enjoy turning ideas into polished interfaces that work well across devices.
                    </p>
                </div>
                <div className="about-image-wrap" data-reveal="right">
                    <img src={aboutImage} alt="Developer workspace with code on monitors" />
                </div>
            </div>
        </section>
    );
}
export default About;

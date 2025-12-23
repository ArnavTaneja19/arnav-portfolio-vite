export default function About() {
    return (
        <section className="about" id="about">
            <div className="max-width">
                <h2 className="title">About Me</h2>
                <div className="about-content">
                    <div className="column left">
                        <img src="/arnav.jpg" alt="Arnav" />
                    </div>
                    <div className="column right">
                        <div className="text">
                            I'm Arnav and I'm a <span>Front End Developer</span>
                        </div>
                        <ul>
                            <li><b>Programming:</b> C, C++, Python, Go</li>
                            <li><b>Web:</b> HTML, CSS, JavaScript, React</li>
                            <li><b>Tools:</b> VS Code, GitHub, Photoshop</li>
                        </ul>
                        <a href="/resume.pdf">Download CV</a>
                    </div>
                </div>
            </div>
        </section>
    );
}

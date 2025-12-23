import { useEffect, useRef, useState } from "react";

const skillsData = [
    { name: "HTML", level: "90%" },
    { name: "CSS", level: "85%" },
    { name: "JavaScript", level: "80%" },
    { name: "React", level: "70%" },
    { name: "Python", level: "75%" },
    { name: "GoLang", level: "65%" }
];

export default function Skills() {
    const sectionRef = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.3 }
        );

        if (sectionRef.current) observer.observe(sectionRef.current);
    }, []);

    return (
        <section className="skills" id="skills" ref={sectionRef}>
            <div className="max-width">
                <h2 className="title">My Skills</h2>

                <div className="skills-content">
                    <div className="column left">
                        <div className="text">Technical Skills</div>

                        {skillsData.map((skill, index) => (
                            <div className="skill-bar" key={index}>
                                <div className="info">
                                    <span>{skill.name}</span>
                                    <span>{skill.level}</span>
                                </div>
                                <div className="bar">
                                    <span style={{ width: visible ? skill.level : "0%" }}></span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="column right">
                        <div className="text">Personal Qualities</div>
                        <ul>
                            <li>Strong problem-solving skills</li>
                            <li>Fast learner & adaptable</li>
                            <li>Detail-oriented</li>
                            <li>Team player</li>
                            <li>Passionate about development</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}

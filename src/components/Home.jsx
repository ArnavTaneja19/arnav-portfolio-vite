import { useEffect, useRef } from "react";
import Typed from "typed.js";

export default function Home() {
    const typingRef = useRef(null);

    useEffect(() => {
        const typed = new Typed(typingRef.current, {
            strings: ["Engineer", "Coding Enthusiast", "Front End Developer"],
            typeSpeed: 100,
            backSpeed: 60,
            loop: true
        });

        return () => typed.destroy();
    }, []);

    return (
        <section className="home" id="home">
            <div className="max-width">
                <div className="home-content">
                    <div className="text-1">My name is</div>
                    <div className="text-2">Arnav Taneja</div>
                    <div className="text-3">
                        And I'm a <span ref={typingRef}></span>
                    </div>
                    <a href="/resume.pdf" download>DOWNLOAD RESUME</a>
                </div>
            </div>
        </section>
    );
}

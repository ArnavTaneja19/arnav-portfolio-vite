import { useState, useEffect } from "react";

export default function Navbar() {
    const [sticky, setSticky] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            setSticky(window.scrollY > 20);
        };
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <nav className={`navbar ${sticky ? "sticky" : ""}`}>
            <div className="max-width">
                <div className="logo">
                    <a href="#home">Arnav<span>folio</span></a>
                </div>

                <ul className={`menu ${menuOpen ? "active" : ""}`}>
                    <li><a href="#home">Home</a></li>
                    <li><a href="#about">About</a></li>
                    <li><a href="#skills">Skills</a></li>
                    <li><a href="#Education">Education</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>

                <div className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
                    <i className="fas fa-bars"></i>
                </div>
            </div>
        </nav>
    );
}

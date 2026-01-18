import { Link } from "react-router-dom";
import "./Home.css";
import { useEffect, useState } from "react";

export default function Home() {
    const texts = [" Save Your Time?", " Delegate chaos", " Bring our heroes"];
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev+1) % texts.length);
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="home">
            {/* Hero Section */}
            <div className="home-hero">
                <h1>
                    Ready to

                    {/* ✅ key used to re-run animation every change */}
                    <span key={index} className="upEffect">
                        {texts[index]}
                    </span>
                </h1>

                <p>Delegate your chaos. Summon a Hero.</p>
            </div>

            {/* Main Card */}
            <div className="home-card">
                <h2>Welcome to CampusJugaad 🚀</h2>
                <p>Post your task, set urgency and incentive, and let others help you quickly.</p>

                <div className="home-actions">
                    <button className="home-btn primary">Post a Task</button>
                    <button className="home-btn">Explore Tasks</button>
                </div>
            </div>

            {/* Footer */}
            <div className="home-footer">
                <p>Made with ❤️ by <span>Team Sashwat</span></p>
                <p>© 2025 CAMPUSJUGAAD • ALL RIGHTS RESERVED</p>
            </div>
        </div>
    );
}

import { Link } from "react-router-dom";

import "./Home.css";

export default function Home() {
    return (
        <div className="home">
            {/* Hero Section */}
            <div className="home-hero">
                <h1>Ready to <br />
                    <span>Save Your Time?</span>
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
                <p>
                    <Link to="/"></Link>
                    Made with ❤️ by <span>Team Sashwat</span>
                </p>
                <p>© 2025 CAMPUSJUGAAD • ALL RIGHTS RESERVED</p>
            </div>
        </div>
    );
}

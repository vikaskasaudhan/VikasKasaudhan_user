import { Link, NavLink } from "react-router-dom";
import "./Header.css";

export default function Header() {
    return (
        <header className="cj-header">
            {/* Left */}
            <div className="cj-left">
                <div className="cj-logo">CJ</div>

                <Link to="/" className="cj-brand">
                    CampusJugaad
                </Link>
            </div>

            {/* Center */}
            <nav className="cj-nav">
                <NavLink to="/" className={({ isActive }) => (isActive ? "cj-link active" : "cj-link")}>Home</NavLink>
                <NavLink to="/login" className={({ isActive }) => (isActive ? "cj-link active" : "cj-link")}>Login</NavLink>
                <NavLink to="/signup" className={({ isActive }) => (isActive ? "cj-link active" : "cj-link")}>Signup</NavLink>
                <NavLink to="/post" className={({ isActive }) => (isActive ? "cj-link active" : "cj-link")}>Post</NavLink>
                <NavLink to="/find" className={({ isActive }) => (isActive ? "cj-link active" : "cj-link")}>Find</NavLink>
                <NavLink to="/dashboard" className={({ isActive }) => (isActive ? "cj-link active" : "cj-link")}>Dashboard</NavLink>
                <NavLink to="/leaderboard" className={({ isActive }) => (isActive ? "cj-link active" : "cj-link")}>Leaderboard</NavLink>
            </nav>

            {/* Right */}
            <div className="cj-right">
                <div className="cj-wallet">
                    <span className="cj-wallet-icon">💳</span>
                    <span className="cj-wallet-amount">₹10000000000217</span>
                </div>

                <button className="cj-icon-btn" title="Theme">
                    ☀️
                </button>

                <button className="cj-icon-btn" title="Notifications">
                    🔔
                </button>

                <div className="cj-profile">VI</div>
            </div>
        </header>
    );
}

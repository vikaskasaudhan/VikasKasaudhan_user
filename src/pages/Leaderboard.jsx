import { Link } from "react-router-dom";

export default function Post() {
    return (
        <div>
            <h2 style={{ color: "white" }}>Post Page</h2>

            <Link to="/leaderboard" style={{ color: "cyan" }}>
                Go to Post
            </Link>
        </div>
    );
}

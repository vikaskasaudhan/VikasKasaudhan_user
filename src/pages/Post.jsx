// import { Link } from "react-router-dom";

// export default function Post() {
//     return (
//         <div>
//             <h2 style={{ color: "white" }}>Post Page</h2>

//             <Link to="/post" style={{ color: "cyan" }}>
//                 Go to Post
//             </Link>
//         </div>
//     );
// }


import React, { useState } from "react";
import "./post.css";

export default function Post() {
    const [urgency, setUrgency] = useState("MEDIUM");

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Task Posted ✅ (UI Only)");
    };

    return (
        <div className="post-page">
            <div className="post-card">
                <form onSubmit={handleSubmit}>
                    {/* Task Name */}
                    <div className="field">
                        <label>Task Name</label>
                        <input type="text" placeholder="Task Name" required />
                    </div>

                    {/* Middle Section Grid */}
                    <div className="grid-two">
                        {/* Task Details */}
                        <div className="field">
                            <label>Task Details</label>
                            <textarea placeholder="Brief details about the task..." required />
                        </div>

                        {/* Right Side */}
                        <div className="right-side">
                            {/* Deadline */}
                            <div className="field">
                                <label>Deadline</label>
                                <div className="date-box">
                                    <input type="datetime-local" required />
                                </div>
                            </div>

                            {/* Urgency */}
                            <div className="field">
                                <label>Urgency</label>

                                <div className="urgency-row">
                                    <button
                                        type="button"
                                        className={`urgency-btn low ${urgency === "LOW" ? "active" : ""}`}
                                        onClick={() => setUrgency("LOW")}
                                    >
                                        💧 <span>LOW</span>
                                    </button>

                                    <button
                                        type="button"
                                        className={`urgency-btn medium ${urgency === "MEDIUM" ? "active" : ""}`}
                                        onClick={() => setUrgency("MEDIUM")}
                                    >
                                        🔥🔥 <span>MEDIUM</span>
                                    </button>

                                    <button
                                        type="button"
                                        className={`urgency-btn urgent ${urgency === "URGENT" ? "active" : ""}`}
                                        onClick={() => setUrgency("URGENT")}
                                    >
                                        🔥🔥🔥 <span>URGENT</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Grid */}
                    <div className="grid-two bottom">
                        {/* Incentive */}
                        <div className="field">
                            <label>Incentive Amount</label>
                            <input type="number" placeholder="₹ Enter amount" required />
                        </div>

                        {/* Location */}
                        <div className="field">
                            <label>Location (Optional)</label>
                            <input type="text" placeholder="e.g., Library, Hostel 4" />
                        </div>
                    </div>

                    {/* Submit */}
                    <button className="submit-btn" type="submit">
                        🛡️ POST QUEST & HOLD FUNDS
                    </button>
                </form>
            </div>
        </div>
    );
}

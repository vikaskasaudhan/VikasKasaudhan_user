import "./App.css";
import Header from "./MyComponents/Header";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup"
import Post from "./pages/Post"
import Find from "./pages/Find";
import Dashboard from "./pages/Dashboard";
import Leaderboard from "./pages/Leaderboard";

function App() {
    return (
        <BrowserRouter>
            <Header />
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/post" element={<Post />} />
                <Route path="/find" element={<Find />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/leaderboard" element={<Leaderboard/>} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;


// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Header from "./components/Header";

// // Pages
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import Post from "./pages/Post";
// import Find from "./pages/Find";
// import Dashboard from "./pages/Dashboard";
// import Leaderboard from "./pages/Leaderboard";

// export default function App() {
//     return (
//         <BrowserRouter>
//             <Header />

//             <div style={{ padding: "20px", background: "#0b0f17", minHeight: "100vh" }}>
//                 <Routes>
//                     <Route path="/" element={<Home />} />
//                     <Route path="/login" element={<Login />} />
//                     <Route path="/signup" element={<Signup />} />
//                     <Route path="/post" element={<Post />} />
//                     <Route path="/find" element={<Find />} />
//                     <Route path="/dashboard" element={<Dashboard />} />
//                     <Route path="/leaderboard" element={<Leaderboard />} />
//                 </Routes>
//             </div>
//         </BrowserRouter>
//     );
// }

// // export default App;

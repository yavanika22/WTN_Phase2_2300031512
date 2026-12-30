import { Routes, Route, Link, Navigate } from "react-router";
import { useAuth } from "./AuthContext";
import Labs from "./Labs";
import CourseList from "./components/CourseList";
import { Students, StudentInfo } from "./Students";
import StudentManager from "./StudentManager";

const Home = () => <h2>Home</h2>;
const About = () => <h2>About: Student Management System</h2>;

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/" replace />;
}

function App() {
  const { user, login, logout } = useAuth();

  return (
    <div>
      <nav>
        <Link to="/">Home</Link> | <Link to="/student">Student</Link> |{" "}
        <Link to="/courses">Courses</Link> | <Link to="/about">About</Link> |{" "}
        <Link to="/labs">Labs</Link> | <Link to="/manage">Manage</Link>{" "}
        {user ? (
          <button onClick={logout}>Logout {user}</button>
        ) : (
          <button onClick={login}>Login</button>
        )}
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/student" element={<ProtectedRoute><Students /></ProtectedRoute>}>
          <Route path=":id" element={<StudentInfo />} />
        </Route>
        <Route path="/courses" element={<CourseList />} />
        <Route path="/about" element={<About />} />
        <Route path="/labs" element={<Labs />} />
        <Route path="/manage" element={<StudentManager />} />
      </Routes>
    </div>
  );
}

export default App;
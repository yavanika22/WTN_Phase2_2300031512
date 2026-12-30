import { useState } from "react";
import Header from "./components/Header";
import Welcome from "./components/Welcome";
import StudentList from "./components/StudentList";
import StudentDetails from "./components/StudentDetails";
import Footer from "./components/Footer";
import Counter from "./components/Counter";
import MarksCalculator from "./components/MarksCalculator";
import StudentSearch from "./components/StudentSearch";
import EventsDemo from "./components/EventsDemo";
import RefDemo from "./components/RefDemo";
import LifecycleClass from "./components/LifecycleClass";
import LifecycleHook from "./components/LifecycleHook";
import RegistrationForm from "./components/RegistrationForm";
import UncontrolledForm from "./components/UncontrolledForm";
import withLogger from "./components/withLogger";
import CourseList from "./components/CourseList";
import MouseTracker from "./components/MouseTracker";

const LoggedStudentList = withLogger(StudentList);
const LoggedCourseList = withLogger(CourseList);

function App() {
  const [show, setShow] = useState(true);

  return (
    <div>
      <Header />
      <Welcome />
      <LoggedStudentList />
      <StudentDetails />
      <Counter />
      <MarksCalculator />
      <StudentSearch />
      <EventsDemo />
      <RefDemo />
      <button onClick={() => setShow(!show)}>Show / Hide lifecycle demo</button>
      {show && (
        <div>
          <LifecycleClass />
          <LifecycleHook />
        </div>
      )}
      <RegistrationForm />
      <UncontrolledForm />
      <LoggedCourseList />
      <MouseTracker render={({ x, y }) => <p>Mouse: {x}, {y}</p>} />
      <Footer />
    </div>
  );
}

export default App;
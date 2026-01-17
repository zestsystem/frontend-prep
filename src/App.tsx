import { Routes, Route, Link } from "react-router-dom";
import { QuestionList } from "./QuestionList";
import { Accordion } from "./questions/accordion/Accordion";
import "./index.css";

export function App() {
  return (
    <div className="app">
      <nav>
        <Link to="/">Home</Link>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<QuestionList />} />
          <Route path="/questions/accordion" element={<Accordion />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;

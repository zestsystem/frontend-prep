import { Link } from "react-router-dom";

interface Question {
  id: string;
  name: string;
  difficulty: "easy" | "medium" | "hard";
}

const questions: Question[] = [
  { id: "accordion", name: "Accordion", difficulty: "easy" },
];

export function QuestionList() {
  return (
    <div className="question-list">
      <h1>GreatFrontEnd Practice</h1>
      <ul>
        {questions.map((q) => (
          <li key={q.id}>
            <Link to={`/questions/${q.id}`}>
              {q.name}
              <span className={`difficulty ${q.difficulty}`}>
                {q.difficulty}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

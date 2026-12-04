import { useState } from "react";
import AdminQuestionForm from "./components/AdminQuestionForm.jsx";
import ChoiceOption from "./components/ChoiceOption.jsx";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import Panel from "./components/Panel.jsx";
import QuestionCard from "./components/QuestionCard.jsx";
import RegisterForm from "./components/RegisterForm.jsx";
import TextAnswer from "./components/TextAnswer.jsx";
import questions from "./data/questions.js";

const App = () => {
  // Estado único en el componente padre común: guarda { idDePregunta: valor }
  const [answers, setAnswers] = useState({});

  // Dato derivado calculado en cada render: cuenta las preguntas con respuesta no vacía
  const answered = Object.values(answers).filter(
    (value) => value.trim() !== "",
  ).length;

  // Actualiza el estado de forma inmutable usando la forma funcional y spread
  const handleAnswer = (questionId, value) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  // Reinicia todas las respuestas reemplazando el objeto por uno vacío
  const handleClear = () => {
    setAnswers({});
  };

  return (
    <>
      {/* El progreso calculado baja por props hacia Header */}
      <Header answered={answered} total={questions.length} />
      <main>
        <Panel title="Registro">
          <RegisterForm />
        </Panel>
        <Panel title="Preguntas">
          {/* Cada tarjeta recibe su pregunta y envuelve sus opciones mediante children */}
          <QuestionCard
            question={questions[0]}
            number={1}
            total={questions.length}
          >
            {/* Cada opción recibe checked calculado desde answers y sube el cambio con onAnswer */}
            <ChoiceOption
              questionId={questions[0].id}
              option={questions[0].options[0]}
              checked={answers[questions[0].id] === questions[0].options[0].value}
              onAnswer={handleAnswer}
            />
            <ChoiceOption
              questionId={questions[0].id}
              option={questions[0].options[1]}
              checked={answers[questions[0].id] === questions[0].options[1].value}
              onAnswer={handleAnswer}
            />
            <ChoiceOption
              questionId={questions[0].id}
              option={questions[0].options[2]}
              checked={answers[questions[0].id] === questions[0].options[2].value}
              onAnswer={handleAnswer}
            />
          </QuestionCard>
          <QuestionCard
            question={questions[1]}
            number={2}
            total={questions.length}
          >
            <ChoiceOption
              questionId={questions[1].id}
              option={questions[1].options[0]}
              checked={answers[questions[1].id] === questions[1].options[0].value}
              onAnswer={handleAnswer}
            />
            <ChoiceOption
              questionId={questions[1].id}
              option={questions[1].options[1]}
              checked={answers[questions[1].id] === questions[1].options[1].value}
              onAnswer={handleAnswer}
            />
            <ChoiceOption
              questionId={questions[1].id}
              option={questions[1].options[2]}
              checked={answers[questions[1].id] === questions[1].options[2].value}
              onAnswer={handleAnswer}
            />
          </QuestionCard>
          <QuestionCard
            question={questions[2]}
            number={3}
            total={questions.length}
          >
            {/* Se pasa cadena vacía como respaldo para mantener el textarea siempre controlado */}
            <TextAnswer
              questionId={questions[2].id}
              value={answers[questions[2].id] || ""}
              onAnswer={handleAnswer}
            />
          </QuestionCard>
          {/* Botón sin paréntesis en onClick; deshabilitado cuando no hay respuestas */}
          <button
            type="button"
            onClick={handleClear}
            disabled={answered === 0}
          >
            Borrar mis respuestas
          </button>
        </Panel>
        <Panel title="Administración">
          <AdminQuestionForm />
        </Panel>
      </main>
      <Footer />
    </>
  );
};

export default App;

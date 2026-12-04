// Formatea el indicador de posición de la pregunta dentro de la encuesta
const formatProgress = (number, total) =>
  `Pregunta ${number} de ${total}`;

// Agrupa el enunciado, su progreso y los controles recibidos por children en un fieldset
const QuestionCard = ({ question, number, total, children }) => (
  <fieldset
    className="question-card"
    aria-describedby={`question-${question.id}-progress`}
  >
    <legend>
      {question.text}
      {question.required ? " *" : ""}
    </legend>
    <p id={`question-${question.id}-progress`}>
      {formatProgress(number, total)}
    </p>
    {children}
  </fieldset>
);

export default QuestionCard;

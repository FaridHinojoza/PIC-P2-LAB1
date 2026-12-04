// Respuesta de texto controlada: muestra value y envía el nuevo texto mediante onAnswer
const TextAnswer = ({ questionId, value, onAnswer }) => {
  const textareaId = `question-${questionId}-answer`;

  return (
    <div>
      <label htmlFor={textareaId}>Respuesta</label>
      <textarea
        id={textareaId}
        name={`question-${questionId}`}
        rows={4}
        value={value}
        onChange={(event) => onAnswer(questionId, event.target.value)}
      />
    </div>
  );
};

export default TextAnswer;

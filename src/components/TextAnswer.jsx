const TextAnswer = ({ questionId }) => {
  const textareaId = `question-${questionId}-answer`;

  return (
    <div>
      <label htmlFor={textareaId}>Respuesta</label>
      <textarea id={textareaId} name={`question-${questionId}`} rows={4} />
    </div>
  );
};

export default TextAnswer;

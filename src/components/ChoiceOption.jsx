// Opción de selección única controlada: refleja checked y avisa al padre con onAnswer
const ChoiceOption = ({ questionId, option, checked, onAnswer }) => {
  const inputId = `question-${questionId}-${option.value}`;

  return (
    <div>
      <input
        id={inputId}
        type="radio"
        name={`question-${questionId}`}
        value={option.value}
        checked={checked}
        // Envuelve onAnswer en una flecha para enviar questionId y option.value al cambiar
        onChange={() => onAnswer(questionId, option.value)}
      />
      <label htmlFor={inputId}>{option.label}</label>
    </div>
  );
};

export default ChoiceOption;

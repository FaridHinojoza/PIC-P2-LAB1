const ChoiceOption = ({ questionId, option }) => {
  const inputId = `question-${questionId}-${option.value}`;

  return (
    <div>
      <input
        id={inputId}
        type="radio"
        name={`question-${questionId}`}
        value={option.value}
      />
      <label htmlFor={inputId}>{option.label}</label>
    </div>
  );
};

export default ChoiceOption;

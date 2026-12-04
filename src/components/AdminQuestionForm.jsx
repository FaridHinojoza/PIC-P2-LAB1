// Formulario estático de administración (su funcionalidad se implementa en capítulos posteriores)
const AdminQuestionForm = () => (
  <form>
    <div>
      <label htmlFor="admin-question-text">Texto</label>
      <input id="admin-question-text" type="text" />
    </div>
    <div>
      <label htmlFor="admin-question-type">Tipo</label>
      <select id="admin-question-type" defaultValue="single">
        <option value="single">Opción única</option>
        <option value="text">Texto</option>
      </select>
    </div>
    <div>
      <label htmlFor="admin-question-options">Opciones (una por línea)</label>
      <textarea id="admin-question-options" rows={3} />
    </div>
    <div>
      <input id="admin-question-required" type="checkbox" />
      <label htmlFor="admin-question-required">Obligatoria</label>
    </div>
    <button type="submit">Agregar pregunta</button>
  </form>
);

export default AdminQuestionForm;

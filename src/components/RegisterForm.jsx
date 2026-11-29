const RegisterForm = () => (
  <form>
    <div>
      <label htmlFor="register-name">Nombre</label>
      <input id="register-name" type="text" />
    </div>
    <div>
      <label htmlFor="register-email">Correo</label>
      <input
        id="register-email"
        type="email"
        aria-describedby="email-hint"
      />
      <p id="email-hint">Usa tu correo institucional.</p>
    </div>
    <div>
      <label htmlFor="register-career">Carrera</label>
      <input id="register-career" type="text" />
    </div>
    <button type="submit">Comenzar encuesta</button>
  </form>
);

export default RegisterForm;

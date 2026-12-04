import { useId } from "react";

// Contenedor reutilizable: recibe title y children, y genera un id único con useId
const Panel = ({ title, children }) => {
  const titleId = useId();

  return (
    <section className="panel" aria-labelledby={titleId}>
      <h2 id={titleId}>{title}</h2>
      {children}
    </section>
  );
};

export default Panel;

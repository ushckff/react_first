import "./card.css";

function Card({ person }) {
  const [name, job] = person.split(":");
  return (
    <div className="card">
      <h1 className="card__title">{name}</h1>
      <h2 className="card__job">Job: {job}</h2>
    </div>
  );
}

export default Card;

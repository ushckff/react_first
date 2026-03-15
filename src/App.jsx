import "./App.css";
import Card from "./card";
import { PEOPLE } from "./people";

function App() {
  return (
    <>
      <div className="main">
        {PEOPLE.map((person) => (
          <Card person={person} />
        ))}
      </div>
    </>
  );
}

export default App;

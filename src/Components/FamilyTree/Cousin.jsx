import Friend from "./Friend";
import Special from "./Special";

const Cousin = ({ name, asset }) => {
  return (
    <div>
      <h2> {name} </h2>
      {name === "Abir" && <Special asset={asset}></Special>}
      {name === "Polash" && <Friend></Friend>}
    </div>
  );
};

export default Cousin;

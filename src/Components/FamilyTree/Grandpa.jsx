import Aunty from "./Aunty";
import Dad from "./Dad";
import Uncle from "./Uncle";

const Grandpa = ({ asset }) => {
  return (
    <div>
      <h3>Grandpa</h3>
      <section className="flex justify-center items-center">
        <Dad asset={asset}></Dad>
        <Uncle></Uncle>
        <Aunty asset={asset}></Aunty>
      </section>
    </div>
  );
};

export default Grandpa;

import { use } from "react";
import Cousin from "./Cousin";
import { MoneyContext } from "./FamilyTree";

const Aunty = ({ asset }) => {
  const [money, setMoney] = use(MoneyContext);
  const handleMoney = () => {
    setMoney(money + 500);
  };
  return (
    <div>
      <h3>Aunty</h3>
      <section className="flex">
        <Cousin asset={asset} name="Abir"></Cousin>
        <Cousin name="Polash"></Cousin>
        <button
          onClick={handleMoney}
          className="bg-sky-400 text-black p-2.5 rounded-xl h-fit "
        >
          Add 500 Tk
        </button>
      </section>
    </div>
  );
};

export default Aunty;

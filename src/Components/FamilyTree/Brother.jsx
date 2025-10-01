import { use } from "react";
import { MoneyContext } from "./FamilyTree";

const Brother = () => {
  const [money, setMoney] = use(MoneyContext);

  return (
    <div>
      <h3> Brother </h3>
      <button
        onClick={() => setMoney(money + 100)}
        className="bg-pink-400 text-black p-2.5 rounded-xl mt-3.5"
      >
        Add 100 Tk
      </button>
    </div>
  );
};

export default Brother;

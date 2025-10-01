import { use } from "react";
import { MoneyContext } from "./FamilyTree";

const Friend = () => {
  const [money, setMoney] = use(MoneyContext);

  return (
    <div>
      <h2>Friend</h2>
      <h3>
        Family Got : {money} {setMoney}
      </h3>
    </div>
  );
};

export default Friend;

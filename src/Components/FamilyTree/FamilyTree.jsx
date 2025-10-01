import Grandpa from "./Grandpa";
import "./FamilyTree.css";
import { createContext, useState } from "react";

export const AssetContext = createContext("");
export const MoneyContext = createContext(0);

const FamilyTree = () => {
  const [money, setMoney] = useState(0);
  const asset = "Diamond";
  const newAsset = "Gold";

  return (
    <div className="family-tree">
      <h2 className="text-5xl font-bold my-5 text-green-500 text-center">
        Family Tree / Context API
      </h2>
      <h4 className="text-3xl font-bold my-5 text-blue-500 text-center">
        Total Family Money: {money}
      </h4>
      <MoneyContext value={[money, setMoney]}>
        <AssetContext.Provider value={newAsset}>
          <Grandpa asset={asset}></Grandpa>
        </AssetContext.Provider>
      </MoneyContext>
    </div>
  );
};

export default FamilyTree;

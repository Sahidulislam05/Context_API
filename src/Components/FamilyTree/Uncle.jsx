import Cousin from "./Cousin";

const Uncle = () => {
  return (
    <div>
      <h3>Uncle</h3>
      <section className="flex">
        <Cousin name="Sahid"></Cousin>
        <Cousin name="Hridoy"></Cousin>
      </section>
    </div>
  );
};

export default Uncle;

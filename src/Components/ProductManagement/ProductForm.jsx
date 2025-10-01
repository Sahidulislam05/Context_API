import { useState } from "react";

const ProductForm = ({ handleAddProduct }) => {
  const [error, setError] = useState("");
  const handleProductSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const price = e.target.price.value;
    const quantity = e.target.quantity.value;
    // console.log(name, price, quantity);

    if (name.length === 0) {
      setError("Please provide a product name");
      return;
    } else if (price.length === 0) {
      setError("Please provide a price");
      return;
    } else if (price < 0) {
      setError("Price can not be negative");
      return;
    } else if (quantity.length === 0) {
      setError("Please provide a quantity");
      return;
    } else {
      setError("");
    }
    const newProduct = {
      name,
      price,
      quantity,
    };
    // console.log(newProduct);

    handleAddProduct(newProduct);
  };
  return (
    <div>
      <h1 className="text-5xl font-bold mb-3"> Added a Product </h1>
      <form onSubmit={handleProductSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          className="border-2 border-red-500 mb-2.5 p-2.5"
        />
        <br />
        <input
          type="text"
          name="price"
          placeholder="Product Price"
          className="border-2 border-red-500 mb-2.5 p-2.5"
        />
        <br />
        <input
          type="text"
          name="quantity"
          placeholder="Product Quantity"
          className="border-2 border-red-500 mb-2.5 p-2.5"
        />
        <br />
        <input
          type="submit"
          value="Submit"
          className="border-2 border-blue-500 mb-2.5 p-2.5 rounded-xl"
        />
      </form>
      <p className="font-bold text-2xl text-red-500"> {error} </p>
    </div>
  );
};

export default ProductForm;

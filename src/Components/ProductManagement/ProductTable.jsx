const ProductTable = ({ products }) => {
  return (
    <div>
      <h1 className="text-3xl font-semibold"> Products: {products.length} </h1>
      <table>
        <thead>
          <tr>
            <th>No.</th>
            <th>Product</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product, index) => (
            <tr key={index}>
              <td> {index + 1} </td>
              <td> {product.name} </td>
              <td> {product.price} </td>
              <td> {product.quantity} </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;

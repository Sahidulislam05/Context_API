const SimpleForm = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(e.target.name.value);
    console.log(e.target.email.value);
  };
  return (
    <div className="container mx-auto mt-20">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          className="border-2 border-red-500 p-2"
        />
        <br />
        <input
          className="border-2 border-red-500 p-2 my-3"
          type="email"
          name="email"
          placeholder="Your email"
        />
        <br />
        <input type="submit" value="Submit" />
      </form>
    </div>
  );
};

export default SimpleForm;

import { useState } from "react";

const ControlField = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(name, email, password);
    if (password.length < 6) {
      setError("Password must be 6 characters or longer");
    } else {
      setError("");
    }
  };

  const handlePasswordOnchange = (e) => {
    console.log(e.target.value);
    setPassword(e.target.value);
    // if (password.length < 6) {
    //   setError("Password must be 6 characters or longer");
    // } else {
    //   setError("");
    // }
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };
  const handleNameChange = (e) => {
    setName(e.target.value);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="border-2 border-red-500 p-2 my-3 rounded-xl"
          placeholder="Name"
          defaultValue={name}
          onChange={handleNameChange}
        />
        <br />
        <input
          className="border-2 border-red-500 p-2 my-3 rounded-xl"
          type="email"
          name="email"
          onChange={handleEmailChange}
          defaultValue={email}
          placeholder="Email"
          required
        />
        <br />
        <input
          className="border-2 border-red-500 p-2 my-3 rounded-xl"
          type="password"
          name="password"
          placeholder="password"
          onChange={handlePasswordOnchange}
          defaultValue={password}
          required
        />
        <br />
        <input  className="border-2 border-blue-500 p-2 my-3 rounded-2xl" type="submit" value="Submitted" />
      </form>

      <p className="text-red-500">{error}</p>
    </div>
  );
};

export default ControlField;

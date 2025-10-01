import useInputField from "../../Hooks/UserInputField";

const HookForm = () => {
  const [name, nameOnChange] = useInputField("");
  const [email, emailOnChange] = useInputField("");
  const [password, passwordOnChange] = useInputField("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submit", name, email, password);
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          onChange={nameOnChange}
          defaultValue={name}
          className="border-2 border-red-500"
        />
        <br />
        <input
          type="email"
          name=""
          onChange={emailOnChange}
          defaultValue={email}
        />
        <br />
        <input
          type="password"
          name=""
          onChange={passwordOnChange}
          defaultValue={password}
        />
        <br />
        <input type="submit" value="Submit" />
      </form>
    </div>
  );
};

export default HookForm;

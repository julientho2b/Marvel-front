import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import "./signup.css";
import { Link } from "react-router-dom";
import Loader from "../../components/Loader/Loader";

const Signup = ({ setLogin }) => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      const response = await axios.post(
        "https://site--marvel-back--k9z7l7lvnzcp.code.run/user/signup",
        {
          username: username,
          email: email,
          password: password,
        },
      );

      console.log(response.data);

      navigate("/login");
    } catch (error) {
      setErrorMessage(error.response.data.message);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return isLoading ? (
    <Loader />
  ) : (
    <main>
      <section className="wrapper">
        <div className="signup-page">
          <h1>Signup</h1>
          <form
            onSubmit={async (event) => {
              event.preventDefault();
              if (password.length < 5 || password.length > 10) {
                setErrorMessage("Password must be between 5 and 10 characters");
              } else {
                const success = await handleSubmit();

                if (success) {
                  setErrorMessage("");
                  navigate("/");
                }
              }
            }}
          >
            <div className="signup-input">
              <input
                type="text"
                name="username"
                id="username"
                placeholder="Username"
                value={username}
                onChange={(event) => {
                  setUsername(event.target.value);
                }}
              />
            </div>
            <div className="signup-input">
              <input
                type="email"
                name="email"
                id="email"
                placeholder="Email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                }}
              />
            </div>
            <div className="signup-input">
              <input
                type="password"
                name="password"
                id="password"
                placeholder="Password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                }}
              />
              {errorMessage ? <p className="red">{errorMessage}</p> : null}
            </div>
            <div className="signup-button">
              <button>Signup</button>
              <Link to="/login">Already have an account? Log in!</Link>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
};

export default Signup;

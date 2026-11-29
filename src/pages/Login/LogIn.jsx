import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Cookies from "js-cookie";
import "../Login/login.css";
import Loader from "../../components/Loader/Loader";

const Login = ({ setLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      const response = await axios.post(
        "https://site--marvel-back--k9z7l7lvnzcp.code.run/user/login",
        {
          email: email,
          password: password,
        },
      );

      console.log(response.data);
      Cookies.set("token", response.data.token);
      setLogin(true);
      return true;
    } catch (error) {
      setErrorMessage("Invalid email or password");
      return false;
    }
  };

  return isLoading ? (
    <Loader />
  ) : (
    <main>
      <section className="wrapper">
        <div className="login-page">
          <h1>Login</h1>
          <form
            onSubmit={async (event) => {
              event.preventDefault();

              const success = await handleSubmit();
              setIsLoading(false);

              if (success) {
                navigate("/");
              }
            }}
          >
            <div className="login-input">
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
            <div className="login-input">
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
            <div className="login-button">
              <button>Login</button>
              <Link to="/signup">Don't have an account yet? Sign up!</Link>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
};

export default Login;

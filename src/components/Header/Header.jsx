import { Link } from "react-router-dom";
import logo from "../../assets/marvel.svg";
import "../Header/header.css";
import SearchBar from "../SearchBar/SearchBar";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

const Header = ({
  findComics,
  findCharacters,
  setFindComics,
  setFindCharacters,
  login,
  setLogin,
}) => {
  const navigate = useNavigate();

  return (
    <header>
      <img src={logo} alt="logo" />
      <div className="header-container">
        <SearchBar
          findComics={findComics}
          findCharacters={findCharacters}
          setFindComics={setFindComics}
          setFindCharacters={setFindCharacters}
        />

        <nav>
          <ul>
            <li>
              <Link to="/characters">Characters</Link>
            </li>
            <li>
              <Link to="/comics">Comics</Link>
            </li>
            <li>
              <Link to="/favorites">Favorites</Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="login-signup">
        {login ? (
          <button
            type="button"
            className="logout"
            onClick={() => {
              setLogin(false);
              Cookies.remove("token");
              navigate("/");
            }}
          >
            Logout
          </button>
        ) : (
          <>
            <Link to="/signup">
              <button className="login">Signup</button>
            </Link>
            <Link to="/login">
              <button className="login">Login</button>
            </Link>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;

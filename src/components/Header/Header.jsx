import { Link } from "react-router-dom";
import logo from "../../assets/marvel.svg";
import "../Header/header.css";
import SearchBar from "../SearchBar/SearchBar";
import Cookies from "js-cookie";

const Header = ({
  findComics,
  findCharacters,
  setFindComics,
  setFindCharacters,
  login,
  setLogin,
}) => {
  return (
    <header>
      <img src={logo} alt="logo" />
      <SearchBar
        findComics={findComics}
        findCharacters={findCharacters}
        setFindComics={setFindComics}
        setFindCharacters={setFindCharacters}
      />

      <div className="login-signup">
        {login ? (
          <button
            className="logout"
            onClick={() => {
              setLogin(false);
              Cookies.remove("token");
            }}
          >
            Se deconnecter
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
    </header>
  );
};

export default Header;

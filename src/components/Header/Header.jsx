import { Link } from "react-router-dom";
import logo from "../../assets/marvel.svg";
import "../Header/header.css";
import SearchBar from "../SearchBar/SearchBar";

const Header = ({
  findComics,
  findCharacters,
  setFindComics,
  setFindCharacters,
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

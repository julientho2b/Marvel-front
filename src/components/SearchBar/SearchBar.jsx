import "../SearchBar/search-bar.css";
import { useLocation } from "react-router-dom";

const SearchBar = ({
  findComics,
  findCharacters,
  setFindComics,
  setFindCharacters,
}) => {
  const location = useLocation();

  return location.pathname === "/characters" ? (
    <input
      type="text"
      id="searchbar"
      placeholder="Search your character"
      value={findCharacters}
      onChange={(element) => {
        setFindCharacters(element.target.value);
      }}
    />
  ) : location.pathname === "/comics" ? (
    <input
      type="text"
      id="searchbar"
      placeholder="Search your comic"
      value={findComics}
      onChange={(element) => {
        setFindComics(element.target.value);
      }}
    />
  ) : (
    <div className="black"></div>
  );
};

export default SearchBar;

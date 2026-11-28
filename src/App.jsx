import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navigate } from "react-router-dom";
import Header from "./components/Header/Header";
import Characters from "./pages/Characters/Characters";
import Comics from "./pages/Comics/Comics";
import ComicsByCharacters from "./pages/ComicsByCharacters/ComicsByCharacters";
import Favorites from "./pages/Favorites/Favorites";
import { useState } from "react";
import Cookies from "js-cookie";
import Login from "./pages/Login/LogIn";
import Signup from "./pages/SignUp/SignUp";

function App() {
  const [findCharacters, setFindCharacters] = useState("");
  const [findComics, setFindComics] = useState("");
  const [favoriteCharacter, setFavoriteCharacter] = useState([]);
  const [favoriteComics, setFavoriteComics] = useState([]);
  const [login, setLogin] = useState(Cookies.get("token") ? true : false);

  return (
    <Router>
      <Header
        findCharacters={findCharacters}
        setFindCharacters={setFindCharacters}
        findComics={findComics}
        setFindComics={setFindComics}
        login={login}
        setLogin={setLogin}
      />
      <Routes>
        <Route path="/" element={<Navigate to="/characters" replace />} />
        <Route
          path="/characters"
          element={
            <Characters
              findCharacters={findCharacters}
              favoriteCharacter={favoriteCharacter}
              setFavoriteCharacter={setFavoriteCharacter}
            />
          }
        />
        <Route
          path="/comics"
          element={
            <Comics
              findComics={findComics}
              favoriteComics={favoriteComics}
              setFavoriteComics={setFavoriteComics}
            />
          }
        />
        <Route path="/comics/:id" element={<ComicsByCharacters />} />
        <Route
          path="/favorites"
          element={
            login ? (
              <Favorites
                favoriteCharacter={favoriteCharacter}
                setFavoriteCharacter={setFavoriteCharacter}
                favoriteComics={favoriteComics}
                setFavoriteComics={setFavoriteComics}
              />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route path="/login" element={<Login setLogin={setLogin} />} />
        <Route path="/signup" element={<Signup setLogin={setLogin} />} />
      </Routes>
    </Router>
  );
}

export default App;

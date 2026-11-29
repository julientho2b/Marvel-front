import "../Favorites/favorites.css";
import { FaHeart } from "react-icons/fa";
import axios from "axios";
import Cookies from "js-cookie";
import { useState, useEffect } from "react";

const Favorites = ({
  favoriteCharacter,
  setFavoriteCharacter,
  favoriteComics,
  setFavoriteComics,
}) => {
  const [characters, setCharacters] = useState([]);
  const [comics, setComics] = useState([]);

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const response = await axios.get(
          "https://site--marvel-back--k9z7l7lvnzcp.code.run/user/favorites",
          {
            headers: { Authorization: `Bearer ${Cookies.get("token")}` },
          },
        );

        const { favoriteCharacters, favoriteComics } = response.data;

        const charactersResponses = await Promise.all(
          favoriteCharacters.map((id) =>
            axios.get(
              `https://site--marvel-back--k9z7l7lvnzcp.code.run/character/${id}`,
            ),
          ),
        );
        const comicsResponses = await Promise.all(
          favoriteComics.map((id) =>
            axios.get(
              `https://site--marvel-back--k9z7l7lvnzcp.code.run/comic/${id}`,
            ),
          ),
        );

        setCharacters(charactersResponses.map((res) => res.data));
        setComics(comicsResponses.map((res) => res.data));
      } catch (error) {
        console.log(error.message);
      }
    };

    fetchFavorites();
  }, [favoriteCharacter, favoriteComics]);

  const removeCharacter = async (id) => {
    try {
      await axios.delete(
        `https://site--marvel-back--k9z7l7lvnzcp.code.run/user/favorites/character/${id}`,
        {
          headers: { Authorization: `Bearer ${Cookies.get("token")}` },
        },
      );
      setFavoriteCharacter(favoriteCharacter.filter((fav) => fav !== id));
    } catch (error) {
      console.log(error.message);
    }
  };

  const removeComic = async (id) => {
    try {
      await axios.delete(
        `https://site--marvel-back--k9z7l7lvnzcp.code.run/user/favorites/comic/${id}`,
        {
          headers: { Authorization: `Bearer ${Cookies.get("token")}` },
        },
      );
      setFavoriteComics(favoriteComics.filter((fav) => fav !== id));
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <main>
      <section className="wrapper">
        <h1>Favorites</h1>

        {characters.length > 0 && (
          <div className="favorites-display">
            <h2 className="fav-title">Characters</h2>
            <div className="favorites">
              {characters.map((element) => {
                return (
                  <article key={element._id} className="favorites-characters">
                    <img
                      className="favorites-img"
                      src={`${element.thumbnail.path}.${element.thumbnail.extension}`}
                      alt={element.name}
                    />
                    <div>
                      <FaHeart
                        className="empty"
                        onClick={() => {
                          removeCharacter(element._id);
                        }}
                      />
                    </div>
                    <h2>{element.name}</h2>
                  </article>
                );
              })}
            </div>
          </div>
        )}
        {comics.length > 0 && (
          <div className="favorites-display">
            <h2 className="fav-title">Comics</h2>
            <div className="favorites">
              {comics.map((element) => {
                return (
                  <article key={element._id} className="favorites-comics">
                    <img
                      className="favorites-img"
                      src={`${element.thumbnail.path}.${element.thumbnail.extension}`}
                      alt={element.title}
                    />
                    <div>
                      <FaHeart
                        className="empty"
                        onClick={() => {
                          removeComic(element._id);
                        }}
                      />
                    </div>
                    <h2>{element.title}</h2>
                    <p className="description">{element.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </main>
  );
};

export default Favorites;

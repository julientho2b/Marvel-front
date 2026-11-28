import "../Characters/characters.css";
import axios from "axios";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Pagination from "../../components/Pagination/Pagination";
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import Loader from "../../components/Loader/Loader";

const Characters = ({
  findCharacters,
  favoriteCharacter,
  setFavoriteCharacter,
}) => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [charactersPage, setCharactersPage] = useState(1);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3000/characters?page=${charactersPage}&name=${findCharacters}`,
        );

        setData(response.data);
      } catch (error) {
        console.log(error.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [charactersPage, findCharacters]);

  const handleFavorite = async (element) => {
    try {
      const response = await axios.post(
        `http://localhost:3000/user/favorites/character`,
        { id: element._id },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
    } catch (error) {
      console.log(error.message);
    }
  };

  return isLoading ? (
    <Loader />
  ) : (
    <main>
      <section className="wrapper">
        <h1>Characters list</h1>
        <div className="characters-container">
          {data.results.map((element) => {
            const isLiked = favoriteCharacter.find(
              (fav) => fav._id === element._id,
            );
            return (
              <article key={element._id} className="characters">
                <Link to={`/comics/${element._id}`}>
                  <img
                    className="characters-img"
                    src={`${element.thumbnail.path}.${element.thumbnail.extension}`}
                    alt={element.name}
                  />
                </Link>
                <div>
                  {isLiked ? (
                    <FaHeart
                      className="full"
                      onClick={() => {
                        const copy = [...favoriteCharacter];

                        const newTab = copy.filter(
                          (fav) => fav._id !== element._id,
                        );

                        setFavoriteCharacter(newTab);
                      }}
                    />
                  ) : (
                    <FaRegHeart
                      className="empty"
                      onClick={() => {
                        const copy = [...favoriteCharacter];

                        if (
                          copy.find((fav) => fav._id === element._id) ===
                          undefined
                        ) {
                          copy.push(element);
                        }
                        setFavoriteCharacter(copy);
                      }}
                    />
                  )}
                </div>
                <div className="title-display">
                  <h2>{element.name}</h2>
                  {element.description && (
                    <p className="description">{element.description}</p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <Pagination
        page={charactersPage}
        setPage={setCharactersPage}
        dataCount={data.count}
      />
    </main>
  );
};

export default Characters;

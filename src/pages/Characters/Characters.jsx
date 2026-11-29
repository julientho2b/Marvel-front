import "../Characters/characters.css";
import axios from "axios";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Pagination from "../../components/Pagination/Pagination";
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import Loader from "../../components/Loader/Loader";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

const Characters = ({
  findCharacters,
  favoriteCharacter,
  setFavoriteCharacter,
  showMessage,
  setShowMessage,
}) => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [charactersPage, setCharactersPage] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `https://site--marvel-back--k9z7l7lvnzcp.code.run/characters?page=${charactersPage}&name=${findCharacters}`,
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

  const addFavorite = async (element) => {
    if (!Cookies.get("token")) {
      setShowMessage(true);
      return;
    }
    try {
      const response = await axios.post(
        "https://site--marvel-back--k9z7l7lvnzcp.code.run/user/favorites/character",
        { _id: element._id },
        {
          headers: {
            Authorization: `Bearer ${Cookies.get("token")}`,
          },
        },
      );

      setFavoriteCharacter(response.data);
    } catch (error) {
      console.log(error.response.data);
    }
  };

  const removeFavorite = async (element) => {
    try {
      const response = await axios.delete(
        `https://site--marvel-back--k9z7l7lvnzcp.code.run/user/favorites/character/${element._id}`,
        { headers: { Authorization: `Bearer ${Cookies.get("token")}` } },
      );
      setFavoriteCharacter(response.data);
    } catch (error) {
      console.log(error.response.data);
    }
  };

  return isLoading ? (
    <Loader />
  ) : (
    <main>
      {showMessage && (
        <div className="login-overlay">
          <div className="login-message">
            <h2>Wait hero ! You have to be logged in to add favorites</h2>
            <button
              onClick={() => {
                setShowMessage(false);
                navigate("/login");
              }}
            >
              Login
            </button>
            <button
              onClick={() => {
                setShowMessage(false);
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
      <section className="wrapper">
        <h1>Characters list</h1>
        <div className="characters-container">
          {data.results.map((element) => {
            const isLiked = favoriteCharacter.includes(element._id);
            return (
              <article key={element._id} className="characters">
                <img
                  className="characters-img"
                  src={`${element.thumbnail.path}.${element.thumbnail.extension}`}
                  alt={element.name}
                />

                <div>
                  {isLiked ? (
                    <FaHeart
                      className="full"
                      onClick={() => {
                        removeFavorite(element);
                      }}
                    />
                  ) : (
                    <FaRegHeart
                      className="empty"
                      onClick={() => {
                        addFavorite(element);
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
                <Link to={`/comics/${element._id}`} className="showcomics">
                  <button>Show comics</button>
                </Link>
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

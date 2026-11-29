import "../Comics/comics.css";
import axios from "axios";
import { useState, useEffect } from "react";
import Pagination from "../../components/Pagination/Pagination";
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import Loader from "../../components/Loader/Loader";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

const Comics = ({
  findComics,
  favoriteComics,
  setFavoriteComics,
  showMessage,
  setShowMessage,
}) => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [comicsPage, setComicsPage] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `https://site--marvel-back--k9z7l7lvnzcp.code.run/comics?page=${comicsPage}&title=${findComics}`,
        );
        setData(response.data);
      } catch (error) {
        console.log(error.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [comicsPage, findComics]);

  const addFavorite = async (element) => {
    if (!Cookies.get("token")) {
      setShowMessage(true);

      return;
    }
    try {
      const response = await axios.post(
        "https://site--marvel-back--k9z7l7lvnzcp.code.run/user/favorites/comic",
        { _id: element._id },
        {
          headers: {
            Authorization: `Bearer ${Cookies.get("token")}`,
          },
        },
      );

      setFavoriteComics(response.data);
    } catch (error) {
      console.log(error.response.data);
    }
  };

  const removeFavorite = async (element) => {
    try {
      const response = await axios.delete(
        `https://site--marvel-back--k9z7l7lvnzcp.code.run/user/favorites/comic/${element._id}`,
        { headers: { Authorization: `Bearer ${Cookies.get("token")}` } },
      );
      setFavoriteComics(response.data);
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
        <h1>Comics List</h1>
        <div className="comics-container">
          {data.results.map((element) => {
            const isLiked = favoriteComics.includes(element._id);
            return (
              <article className="comics" key={element._id}>
                <img
                  className="comics-img"
                  src={`${element.thumbnail.path}.${element.thumbnail.extension}`}
                  alt={element.name}
                />
                <div className="comics-display">
                  <h2>{element.title}</h2>
                  {element.description && (
                    <p className="description">{element.description}</p>
                  )}
                </div>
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
              </article>
            );
          })}
        </div>
      </section>
      <Pagination
        page={comicsPage}
        setPage={setComicsPage}
        dataCount={data.count}
      />
    </main>
  );
};

export default Comics;

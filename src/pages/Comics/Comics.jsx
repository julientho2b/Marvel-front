import "../Comics/comics.css";
import axios from "axios";
import { useState, useEffect } from "react";
import Pagination from "../../components/Pagination/Pagination";
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import Loader from "../../components/Loader/Loader";

const Comics = ({ findComics, favoriteComics, setFavoriteComics }) => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [comicsPage, setComicsPage] = useState(1);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3000/comics?page=${comicsPage}&title=${findComics}`,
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

  return isLoading ? (
    <Loader />
  ) : (
    <main>
      <section className="wrapper">
        <h1>Comics List</h1>
        <div className="comics-container">
          {data.results.map((element) => {
            const isLiked = favoriteComics.find(
              (fav) => fav._id === element._id,
            );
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
                        const copy = [...favoriteComics];

                        const newTab = copy.filter(
                          (fav) => fav._id !== element._id,
                        );

                        setFavoriteComics(newTab);
                      }}
                    />
                  ) : (
                    <FaRegHeart
                      className="empty"
                      onClick={() => {
                        const copy = [...favoriteComics];

                        if (
                          copy.find((fav) => fav._id === element._id) ===
                          undefined
                        ) {
                          copy.push(element);
                        }
                        setFavoriteComics(copy);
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

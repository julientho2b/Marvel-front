import "../ComicsByCharacters/comics-by-characters.css";
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import Loader from "../../components/Loader/Loader";
const ComicsByCharacters = () => {
  const params = useParams();
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `https://site--marvel-back--k9z7l7lvnzcp.code.run/comics/${params.id}`,
        );

        setData(response.data);
      } catch (error) {
        console.error(error.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [params.id]);

  return isLoading ? (
    <Loader />
  ) : (
    <main>
      <section className="wrapper">
        <h1>Comics by Character</h1>
        <div className="hero-character">
          <img
            src={`${data.thumbnail.path}.${data.thumbnail.extension}`}
            alt="Photo du héros"
          />
          <h2>{data.name}</h2>
          <p>{data.description}</p>
        </div>
        <div className="comics-character">
          {data.comics.map((element) => {
            return (
              <article key={element._id}>
                <img
                  src={`${element.thumbnail.path}.${element.thumbnail.extension}`}
                  alt={element.name}
                />
                <div className="comics-title">
                  <h2>{element.title}</h2>
                  <p className="description">{element.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
};

export default ComicsByCharacters;

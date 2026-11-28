import "../Favorites/favorites.css";
import { FaHeart } from "react-icons/fa";

const Favorites = ({
  favoriteCharacter,
  setFavoriteCharacter,
  favoriteComics,
  setFavoriteComics,
}) => {
  return (
    <main>
      <section className="wrapper">
        <h1>Favorites</h1>

        {favoriteCharacter.length > 0 && (
          <div className="favorites-display">
            <h2 className="fav-title">Characters</h2>
            <div className="favorites">
              {favoriteCharacter.map((element) => {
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
                          const copy = [...favoriteCharacter];

                          const newTab = copy.filter(
                            (fav) => fav._id !== element._id,
                          );
                          setFavoriteCharacter(newTab);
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
        {favoriteComics.length > 0 && (
          <div className="favorites-display">
            <h2 className="fav-title">Comics</h2>
            <div className="favorites">
              {favoriteComics.map((element) => {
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
                          const copy = [...favoriteComics];

                          const newTab = copy.filter(
                            (fav) => fav._id !== element._id,
                          );
                          setFavoriteComics(newTab);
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

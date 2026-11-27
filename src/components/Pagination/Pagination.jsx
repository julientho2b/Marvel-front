import "../Pagination/pagination.css";
import { useLocation } from "react-router-dom";

const Pagination = ({ page, setPage, dataCount }) => {
  const location = useLocation();
  const pagination = (count) => {
    const tab = [];
    const numberOfPages = Math.ceil(count / 100);
    const startPage = Math.floor((page - 1) / 20) * 20 + 1;
    const endPage = Math.min(startPage + 19, numberOfPages);
    for (let i = startPage; i <= endPage; i++) {
      tab.push(i);
    }
    return tab;
  };

  return (
    <section className="wrapper">
      <div className="pagination">
        {location.pathname === "/comics" && (
          <>
            <button
              className="first-last"
              disabled={page === 1}
              onClick={() => setPage(1)}
            >
              {"<<"}
            </button>

            <button
              className="fast-navigation"
              disabled={page <= 1}
              onClick={() => {
                setPage((prev) =>
                  Math.max(1, Math.floor((prev - 1) / 20) * 20 - 19),
                );
              }}
            >
              {"-20"}
            </button>
          </>
        )}
        {location.pathname === "/characters" && (
          <button
            disabled={page <= 1}
            onClick={() => {
              setPage((prev) => prev - 1);
            }}
          >
            {"<"}
          </button>
        )}
        {pagination(dataCount).map((pageNumber, index) => {
          return (
            <button
              key={index}
              className={pageNumber === page ? "red-button" : ""}
              onClick={() => {
                setPage(pageNumber);
              }}
            >
              {pageNumber}
            </button>
          );
        })}
        {location.pathname === "/characters" && (
          <button
            disabled={page >= Math.ceil(dataCount / 100)}
            onClick={() => {
              setPage((prev) => prev + 1);
            }}
          >
            {">"}
          </button>
        )}

        {location.pathname === "/comics" && (
          <>
            <button
              className="fast-navigation"
              disabled={page >= Math.ceil(dataCount / 100)}
              onClick={() => {
                setPage((prev) => Math.floor((prev - 1) / 20) * 20 + 21);
              }}
            >
              {"+20"}
            </button>

            <button
              className="first-last"
              disabled={page >= Math.ceil(dataCount / 100)}
              onClick={() => setPage(Math.ceil(dataCount / 100))}
            >
              {">>"}
            </button>
          </>
        )}
      </div>
    </section>
  );
};

export default Pagination;

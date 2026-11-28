import { CircleLoader } from "react-spinners";
import "../Loader/loader.css";

const Loader = () => {
  return (
    <div className="loader-container">
      <CircleLoader color="#f43f5e" size={100} speedMultiplier={3} />
    </div>
  );
};
export default Loader;

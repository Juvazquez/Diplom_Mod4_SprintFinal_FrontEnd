import { ToastContainer } from "react-toastify";
import AppRouter from "./router/AppRouter";
import Navbar from "./components/Navbar";
import FavoritesModal from "./components/FavoritesModal";

const App = () => {
  return (
    <>
      <ToastContainer />
      <Navbar />
      <FavoritesModal />
      <AppRouter />
    </>
  );
};

export default App;

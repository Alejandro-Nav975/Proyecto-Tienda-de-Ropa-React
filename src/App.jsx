import Header from "./Components/Header/Header";
import Banner from "./Components/Banner/Banner";
import Footer from "./Components/Footer/Footer";
import { Outlet } from "react-router-dom";

function App() {
  return (
    <>
      <Header />
      <Banner />
      <main className="container"></main>
      <Outlet />

      <Footer />
    </>
  );
}

export default App;




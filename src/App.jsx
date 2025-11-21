import Header from "./Components/Header/Header";
import Banner from "./Components/Banner/Banner";
import Footer from "./Components/Footer/Footer";
import ProductSection from "./Components/ProductSelection/ProductSection";
import CartSummary from "./features/CartSummary";
import LoginWidget from "./features/Login";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Header />
      <Banner />

      <Routes>
        <Route path="/" element={<ProductSection />} />
        <Route path="/cart" element={<CartSummary />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;



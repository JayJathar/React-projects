import { Routes, Route } from "react-router-dom";
import Calculator from "./Components/calculator/calculator";
import Products from "./Components/Products/Products";
import ProductDetails from "./Components/ProductDetails/ProductDetails";
import Form from "./Components/Form/Form";
import ReactForm from "./Components/ReactForm/ReactForm";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Calculator />} />
      <Route path="/Products" element={<Products />} />
      <Route path="/product/:id" element={<ProductDetails />}></Route>
      <Route path="/Form" element={<Form />}></Route>
      <Route path="/RaectForm" element={<ReactForm />}></Route>
    </Routes>
  );
}

export default App;

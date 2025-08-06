import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./pages/Layout/Mainlayout.jsx";
import BrandPage from "./pages/Brand/BrandPage.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>       
          <Route path="/brand" element={<BrandPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

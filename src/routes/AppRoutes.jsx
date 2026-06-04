import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Menu from "../pages/Menu";

import PublicLayout from "../layout/PublicLayout";

function AppRoutes() {
  return (
    <BrowserRouter>
      <PublicLayout>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/Menu" element={<Menu />} />
        </Routes>
      </PublicLayout>
    </BrowserRouter>
  );
}

export default AppRoutes;

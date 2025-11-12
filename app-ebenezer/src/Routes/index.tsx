import { BrowserRouter, Route, Routes } from "react-router-dom";
import { BaseLayout } from "../Layout/Base";
import { Cipher } from "../Pages/Cipher";
import { Scales } from "../Pages/Scales";

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<BaseLayout />}>
          <Route path="cifras" element={<Cipher />} />
          <Route path="escalas" element={<Scales />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

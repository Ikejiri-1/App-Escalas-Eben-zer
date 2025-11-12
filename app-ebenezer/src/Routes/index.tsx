import { BrowserRouter, Route, Routes } from "react-router-dom";
import { BaseLayout } from "../Layout/Base";

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<BaseLayout />} />
      </Routes>
    </BrowserRouter>
  );
};

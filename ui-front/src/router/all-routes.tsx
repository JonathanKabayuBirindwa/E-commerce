import { Route, Routes } from "react-router-dom";
import AdminRoutes from "./admin-routes";
import UserRoutes from "./user-routes";

const indexRoutes = [...AdminRoutes, ...UserRoutes];

export const AllROutes = () => {
  return (
    <Routes>
      {indexRoutes.map((item, index) => (
        <Route key={index} path={item.path} element={item.element} />
      ))}
    </Routes>
  );
};

import { Homepage } from "../pages/home/home-page";

const UserRoutes = [
  {
    path: "/",
    element: <Homepage />,
  },
  {
    path: "cart",
    element: "cart",
  },
  {
    path: "/profile",
    element: "Profile",
  },
];

export default UserRoutes
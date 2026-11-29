import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Landing from "./pages/Landing";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Landing /> }, // "/"      -> demos wala landing page
      { path: "home", element: <Home /> },   // "/home"  -> Home 01
      { path: "*", element: <NotFound /> },  // baqi sab -> 404
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;

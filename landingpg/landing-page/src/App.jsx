import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Welcome from "./pages/Welcome";
import Services from "./pages/Services";
import Pricing from "./pages/Pricing";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />, // No Navbar here
  },

  {
    path: "/welcome",
    element: (
      <>
        <Navbar />
        <Welcome />
      </>
    ),
  },

  {
    path: "/services",
    element: (
      <>
        <Navbar />
        <Services />
      </>
    ),
  },

  {
    path: "/pricing",
    element: (
      <>
        <Navbar />
        <Pricing />
      </>
    ),
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
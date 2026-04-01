import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Skills from './pages/Skills.jsx';
import Resume from './pages/Resume.jsx';
import Projects from './pages/Projects.jsx';
import Captens from "./pages/Captens.jsx"; 
import AdAutomaters from "./pages/AdAutomaters.jsx"; 
import Contact from './pages/Contact.jsx';
import Service from './pages/Service.jsx';
import Faq from './pages/Faq.jsx';
import Testimonial from './pages/Testimonial.jsx';

// ✅ Import Bootstrap (CSS + JS)
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    

    children: [
    
      {
        index: true,     // 👈 this makes Home the default route
        element: <Home />,
      },
      {
        path: "/home",
        element: <Home />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/skills",
        element: <Skills />,
      },
      {
        path: "/resume",
        element: <Resume />,
      },
      {
        path: "/projects",
        element: <Projects />,
      },
      {
        path: "/captens",
        element: <Captens />,
      },
      {
        path: "/adautomaters",
        element: <AdAutomaters />,
      },
      {
        path: "/services",
        element: <Service />,
      },
      {
        path: "/faq",
        element: <Faq  />,
      },
       {
        path: "/testimonials",
        element: <Testimonial />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);

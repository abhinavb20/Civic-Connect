<<<<<<< HEAD
import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
=======
import { createRoot } from 'react-dom/client'
import MainRoutes from './Routes/MainRoutes'
import { BrowserRouter } from 'react-router'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <MainRoutes />
  </BrowserRouter>

)
>>>>>>> 0d813fcd473bbb3f13d2e7a1ba371088265f5a45

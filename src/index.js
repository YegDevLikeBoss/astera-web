import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from "react-router";
import './index.css';
import './reset.css';
import './global.css';
import './utilities.css';
import App from './App';
import Main from './views/Main';
import Tour from './views/Tour';
import reportWebVitals from './reportWebVitals';

import { DataProvider } from "./store";

import { useEffect } from "react";
import { useLocation } from "react-router";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <DataProvider>
    <BrowserRouter>
      <React.StrictMode>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<App />}>
            <Route index element={<Main />} />
            <Route path="tours/:id" element={<Tour />} />
          </Route>
        </Routes>
      </React.StrictMode>
    </BrowserRouter>
  </DataProvider>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();

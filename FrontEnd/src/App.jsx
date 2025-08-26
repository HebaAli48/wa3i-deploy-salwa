// App.js
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ScrollToTop from "./components/UI/ScrollToTop";
import { userContext } from "./utils/ContextApis";
import { useState } from "react";
import Approuter from "./routes/Approuter";
import { Provider } from "react-redux";
import store from "./store/store";

function App() {
  const [user, setUser] = useState(null);
  const [userUpdated, setUserUpdated] = useState(false);

  return (
    <userContext.Provider
      value={{ user, setUser, userUpdated, setUserUpdated }}
    >
      <Provider store={store}>
        <BrowserRouter
          future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
        >
          <ScrollToTop />
          <Approuter />
        </BrowserRouter>
      </Provider>
    </userContext.Provider>
  );
}

export default App;

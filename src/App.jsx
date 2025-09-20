import { useState } from "react";

import "./App.css";

import { RouterProvider } from "react-router-dom";
import { router } from "./routes/route";
import ReduxProvider from "./redux/slicer/Provider";
import AuthProvider from "./components/AuthProvider";

function App() {
  return (
    <>
      <ReduxProvider>
        <AuthProvider>
          <RouterProvider router={router} />
        </AuthProvider>
      </ReduxProvider>
    </>
  );
}

export default App;

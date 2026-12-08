import { StrictMode, Suspense } from "react";

import ReactDOM from "react-dom/client";

import { GoogleOAuthProvider } from "@react-oauth/google";

import AppRoutes from "./routes/AppRoutes";

import ThemeToggle from "./components/common/ThemeToggle";

import "./index.css";



ReactDOM.createRoot(document.getElementById("root")).render(

  <StrictMode>

    <GoogleOAuthProvider

      clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}

    >

      <Suspense fallback={<p role="status" className="p-6">Loading page...</p>}>

        <AppRoutes />

      </Suspense>

      <ThemeToggle />

    </GoogleOAuthProvider>

  </StrictMode>

);
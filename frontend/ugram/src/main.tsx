import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { ThemeProvider } from "@material-tailwind/react";
import { UserProvider } from "@/contexts/UserContext.tsx";

const rootElement = document.getElementById("root");
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <UserProvider defaultUserId={"e2894a7a-a125-4826-8902-0b3557c3326f"}>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </UserProvider>
    </StrictMode>,
  );
} else {
  console.error("Root element not found");
}

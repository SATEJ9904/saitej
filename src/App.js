import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./LandingPage";
import { useEffect } from "react";
import PrivacyPolicy from "./PrivacyPolicy";

function App() {

useEffect(() => {
  const allowedDomain = "saitejsolutions.com"; // Your domain
  const currentDomain = window.location.hostname;

  if (!currentDomain.includes(allowedDomain) && !currentDomain.includes("localhost")) {
    // Nuke the app if stolen
    document.body.innerHTML = "<h1>Unauthorized Copy Detected. Access Denied.</h1>";
    throw new Error("Piracy detected");
  }
}, []);

  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
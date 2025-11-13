import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ConsciousnessGuide from "./ConsciousnessGuide";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ConsciousnessGuide showAuthor={true} />} />
        <Route
          path="/noauthor"
          element={<ConsciousnessGuide showAuthor={false} />}
        />
      </Routes>
    </Router>
  );
}

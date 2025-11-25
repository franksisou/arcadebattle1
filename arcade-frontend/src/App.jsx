import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import GamePlay from "./pages/GamePlay";
import Ranking from "./pages/Ranking";

import ProtectedRoute from "./routes/ProtectedRoute";
import MainLayout from "./layout/MainLayout";

export default function App() {
  return (
    <>
      <Navbar />

      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/profile"
            element={<ProtectedRoute><Profile /></ProtectedRoute>}
          />
          <Route
            path="/game/:id"
            element={<ProtectedRoute><GamePlay /></ProtectedRoute>}
          />

          {/* Demo route removed for production; use guest login to play without scoring */}

          <Route path="/ranking" element={<Ranking />} />
        </Routes>
      </MainLayout>
    </>
  );
}

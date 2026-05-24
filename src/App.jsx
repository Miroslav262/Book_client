import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home.jsx";
import AddBook from "./pages/AddBookPage.jsx";
import Profile from "./pages/Profile.jsx";
import Exchanges from "./pages/ExchangePage.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Settings from "./pages/Settings.jsx";
import BookPage from "./pages/BookPage.jsx";
import BuyPage from "./pages/BuyPage.jsx";
import MyLibrary from "./pages/MyLibrary.jsx";

export default function App() {
  const userId = localStorage.getItem("userId");

  return (
    <div className="app">
      <header className="header">
        <nav>
          <Link to="/">Каталог</Link>
          <Link to="/exchanges">Обмены</Link>

          <Link to="/my_library">Моя библиотека</Link>


          {userId ? (
            <Link to={`/profile/${userId}`}>Профиль</Link>
          ) : (
            <Link to="/login">Войти</Link>
          )}
        </nav>
      </header>

      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/my_library" element={<MyLibrary />} />

          <Route path="/profile/:id" element={<Profile />} />
          <Route path="/settings/:id" element={<Settings />} />

          <Route path="/exchanges" element={<Exchanges />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/book/:id" element={<BookPage />} />
          <Route path="/book/:id/buy" element={<BuyPage />} />
        </Routes>
      </main>
    </div>
  );
}

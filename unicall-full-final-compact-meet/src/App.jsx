import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dictionary from "./pages/Dictionary";
import About from "./pages/About";
import DeafRoom from "./pages/DeafRoom";
import HearingRoom from "./pages/HearingRoom";
import "./styles.css";

const initialUser = {
  name: "Puguh",
  roomCode: "UNICALL-2045",
  mode: "deaf"
};

export default function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(initialUser);
  const [activeRoom, setActiveRoom] = useState(null);

  function enterRoom() {
    setActiveRoom(user.mode);
    window.scrollTo(0, 0);
  }

  function exitRoom() {
    setActiveRoom(null);
    setPage("login");
    window.scrollTo(0, 0);
  }

  if (activeRoom === "deaf") {
    return <DeafRoom user={user} onExit={exitRoom} />;
  }

  if (activeRoom === "hearing") {
    return <HearingRoom user={user} onExit={exitRoom} />;
  }

  return (
    <>
      <Navbar activePage={page} setPage={setPage} />

      {page === "home" && <Home setPage={setPage} />}
      {page === "login" && <Login user={user} setUser={setUser} onEnterRoom={enterRoom} />}
      {page === "dictionary" && <Dictionary />}
      {page === "about" && <About />}
    </>
  );
}

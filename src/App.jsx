
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Authenticate/Login";
import Signup from "./Authenticate/Signup";
import MainPage from "./MainPage";
// https://sigmagpt-sable.vercel.app/
function App() {
  return (
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} /> 
      </Routes>
  );
}

export default App;
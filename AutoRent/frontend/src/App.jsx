import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";

function Cadastro() {
  return <h1>Cadastro</h1>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
      </Routes>
    </BrowserRouter>
  );
}

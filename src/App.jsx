import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/login";
import { supabase } from './lib/supabase'

function Admin() {
  return <h1>Admin Dashboard</h1>;
}

function Security() {
  return <h1>Security Dashboard</h1>;
}

function Faculty() {
  return <h1>Faculty Dashboard</h1>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/security" element={<Security />} />
        <Route path="/faculty" element={<Faculty />} />
      </Routes>
    </BrowserRouter>
  );
}
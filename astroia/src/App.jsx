import Login from "./pages/Login";
import SelecionarSigno from "./pages/SelecionarSigno";
import Horoscopo from "./pages/Horoscopo";

export default function App() {
  return (
    <div style={{padding: 20}}>
      <Login />
      <SelecionarSigno />
      <Horoscopo />
    </div>
  );
}
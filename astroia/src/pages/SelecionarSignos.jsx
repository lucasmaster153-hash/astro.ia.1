const signos = [
  "Áries","Touro","Gêmeos","Câncer","Leão","Virgem",
  "Libra","Escorpião","Sagitário","Capricórnio","Aquário","Peixes"
];

export default function SelecionarSigno() {
  return (
    <>
      <h2>Escolha seu signo</h2>
      {signos.map(s => (
        <div key={s} className="card">{s}</div>
      ))}
    </>
  );
}
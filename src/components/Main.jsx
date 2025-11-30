import ilustracao from "../assets/ilustracao.png";

function Main() {
  return (
    <main className="main-container">
      <img src={ilustracao} alt="Mapa e viagem" className="hero-img" />

      <h1 className="titulo">
        O seu próximo <span className="destaque">destino</span> pode estar aqui…
      </h1>

      <p className="texto">
        Aqui você encontra uma seleção de <strong>pacotes completos</strong> para as suas
        férias!
      </p>

      <p className="texto">
        No <strong>ConnectFlight</strong> você encontra pacotes nacionais e internacionais
        que incluem passagens aéreas, hotéis, café da manhã e até seguro viagem com
        <strong> preços arrasadores!</strong>
      </p>

      <p className="texto">
        Se você ainda não tem um destino definido, confira nossa seção de ofertas.
      </p>
    </main>
  );
}

export default Main;

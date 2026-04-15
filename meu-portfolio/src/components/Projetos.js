function Projetos() {

  const projetos = [
    {
      nome: "Sereias Shopee 🛍️",
      descricao: "Perfil de achadinhos e vendas"
    },
    {
      nome: "Landing Page",
      descricao: "Página de divulgação"
    },
    {
      nome: "Portfólio",
      descricao: "Meu site em React"
    }
  ];

  return (
    <section>
      <h2>Meus Projetos 🚀</h2>

      {projetos.map((projeto, index) => (
        <div key={index}>
          <h3>{projeto.nome}</h3>
          <p>{projeto.descricao}</p>
        </div>
      ))}

    </section>
  );
}

export default Projetos;
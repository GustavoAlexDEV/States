import Login from './components/props/Login.jsx'; // (1) Importa o componente Login de outra pasta do projeto

function App() {
  // (2) Declaração do componente principal App (componente raiz)

  return (
    // (3) Retorno da interface que será exibida na tela
    <>
      {/*(4) Fragmento vazio, usado para agrupar elementos sem criar div extra*/}
      <Login /> {/* (5) Renderiza o componente Login como parte da interface*/}
    </> // (6) Fim do fragmento
  );
}

export default App; // (7) Exporta o componente App para ser utilizado em main.jsx

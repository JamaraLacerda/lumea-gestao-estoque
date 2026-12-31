
import { useState } from 'react';
import './App.css';
import Produtos from './pages/Produtos';
import Fornecedores from './pages/Fornecedores';
import Associacoes from './pages/Associacoes';

function App() {
  const [pagina, setPagina] = useState('produtos');

  const paginas = {
    produtos: {
      titulo: 'Meus produtos',
      descricao: 'Organize suas pequenas grandes curiosidades.'
    },
    fornecedores: {
      titulo: 'Meus fornecedores',
      descricao: 'Gerencie quem fornece nossas curiosidades.'
    },
    associacoes: {
      titulo: 'Associações',
      descricao: 'Conecte seus produtos aos fornecedores.'
    }
  };

  return (
    <div className="sistema">
      <aside className="menu-lateral">
        <div className="marca">
          <span className="simbolo">☾ ✦</span>
          <h1>LUMÉA</h1>
          <p>Gestão de estoque</p>
        </div>

        <nav>
          <button
            className={pagina === 'produtos' ? 'ativo' : ''}
            onClick={() => setPagina('produtos')}
          >
            ◇ Produtos
          </button>

          <button
            className={pagina === 'fornecedores' ? 'ativo' : ''}
            onClick={() => setPagina('fornecedores')}
          >
            ♡ Fornecedores
          </button>

          <button
            className={pagina === 'associacoes' ? 'ativo' : ''}
            onClick={() => setPagina('associacoes')}
          >
            ✧ Associações
          </button>
        </nav>

        <div className="rodape-menu">
          <span>✦ ☾ ✦</span>
          <p>Um estoque cheio de curiosidades.</p>
        </div>
      </aside>

      <main className="conteudo">
        <header className="cabecalho">
          <span className="boas-vindas">
            ✦ Seu universo criativo
          </span>

          <h2>{paginas[pagina].titulo}</h2>
          <p>{paginas[pagina].descricao}</p>
        </header>

        {pagina === 'produtos' && <Produtos />}

        {pagina === 'fornecedores' && <Fornecedores />}

        {pagina === 'associacoes' && <Associacoes />}
      </main>
    </div>
  );
}

export default App;

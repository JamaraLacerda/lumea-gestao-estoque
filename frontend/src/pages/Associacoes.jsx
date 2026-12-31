
import { useEffect, useState } from 'react';

const API = 'http://localhost:3000';

function Associacoes() {
  const [associacoes, setAssociacoes] = useState([]);
  const [produtos, setProdutos] = useState([]);
  const [fornecedores, setFornecedores] = useState([]);
  const [pesquisa, setPesquisa] = useState('');
  const [produtoId, setProdutoId] = useState('');
  const [fornecedorId, setFornecedorId] = useState('');
  const [modalAberto, setModalAberto] = useState(false);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState('');
  const [erroFormulario, setErroFormulario] = useState('');
  const [mensagem, setMensagem] = useState('');

  async function carregarDados() {
    try {
      const respostas = await Promise.all([
        fetch(`${API}/associacoes`),
        fetch(`${API}/produtos`),
        fetch(`${API}/fornecedores`)
      ]);

      if (respostas.some((resposta) => !resposta.ok)) {
        throw new Error('Erro ao carregar os dados.');
      }

      const dados = await Promise.all(
        respostas.map((resposta) => resposta.json())
      );

      setAssociacoes(dados[0]);
      setProdutos(dados[1]);
      setFornecedores(dados[2]);
      setErro('');
    } catch {
      setErro('Não foi possível carregar os dados.');
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarDados();
  }, []);

  function novaAssociacao() {
    setProdutoId('');
    setFornecedorId('');
    setErroFormulario('');
    setMensagem('');
    setModalAberto(true);
  }

  async function salvarAssociacao(e) {
    e.preventDefault();
    setErroFormulario('');
    setSalvando(true);

    try {
      const resposta = await fetch(`${API}/associacoes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          produto_id: Number(produtoId),
          fornecedor_id: Number(fornecedorId)
        })
      });

      const resultado = await resposta.json();

      if (!resposta.ok) {
        throw new Error(
          resultado.mensagem || 'Erro ao criar associação.'
        );
      }

      setMensagem('Associação criada com sucesso!');
      setModalAberto(false);
      await carregarDados();
    } catch (erro) {
      setErroFormulario(erro.message);
    } finally {
      setSalvando(false);
    }
  }

  async function excluirAssociacao(associacao) {
    const confirmar = window.confirm(
      `Deseja desfazer a associação entre "${associacao.produto}" e "${associacao.fornecedor}"?`
    );

    if (!confirmar) return;

    setErro('');
    setMensagem('');

    try {
      const resposta = await fetch(
        `${API}/associacoes/${associacao.produto_id}/${associacao.fornecedor_id}`,
        { method: 'DELETE' }
      );

      const resultado = await resposta.json();

      if (!resposta.ok) {
        throw new Error(
          resultado.mensagem || 'Erro ao excluir associação.'
        );
      }

      setMensagem('Associação removida com sucesso!');
      await carregarDados();
    } catch (erro) {
      setErro(erro.message);
    }
  }

  const associacoesFiltradas = associacoes.filter(
    (associacao) =>
      `${associacao.produto} ${associacao.fornecedor}`
        .toLowerCase()
        .includes(pesquisa.toLowerCase())
  );

  const produtosVinculados = new Set(
    associacoes.map((item) => item.produto_id)
  ).size;

  const fornecedoresVinculados = new Set(
    associacoes.map((item) => item.fornecedor_id)
  ).size;

  if (carregando) {
    return <p>Carregando associações...</p>;
  }

  return (
    <div className="pagina-associacoes">

      <div className="indicadores">
        <div className="indicador rosa">
          <span>✧ Associações cadastradas</span>
          <strong>{associacoes.length}</strong>
        </div>

        <div className="indicador lavanda">
          <span>◇ Produtos vinculados</span>
          <strong>{produtosVinculados}</strong>
        </div>

        <div className="indicador creme">
          <span>♡ Fornecedores vinculados</span>
          <strong>{fornecedoresVinculados}</strong>
        </div>
      </div>

      {mensagem && (
        <p className="mensagem-sucesso">{mensagem}</p>
      )}

      {erro && (
        <p className="mensagem-erro">{erro}</p>
      )}

      <div className="barra-ferramentas">
        <input
          type="search"
          placeholder="Pesquisar associações..."
          value={pesquisa}
          onChange={(e) => setPesquisa(e.target.value)}
        />

        <button
          className="botao-principal"
          onClick={novaAssociacao}
          disabled={!produtos.length || !fornecedores.length}
        >
          + Nova associação
        </button>
      </div>

      {(!produtos.length || !fornecedores.length) && (
        <p className="mensagem-erro">
          Cadastre pelo menos um produto e um fornecedor
          para criar uma associação.
        </p>
      )}

      <div className="tabela-container">
        <table className="tabela">
          <thead>
            <tr>
              <th>Produto</th>
              <th>Fornecedor</th>
              <th>Situação</th>
              <th>Ações</th>
            </tr>
          </thead>

          <tbody>
            {associacoesFiltradas.map((associacao) => (
              <tr
                key={`${associacao.produto_id}-${associacao.fornecedor_id}`}
              >
                <td>
                  <div className="produto-info">
                    <div className="produto-sem-imagem">◇</div>
                    <strong>{associacao.produto}</strong>
                  </div>
                </td>

                <td>{associacao.fornecedor}</td>

                <td>
                  <span className="estoque-normal">
                    Vinculado
                  </span>
                </td>

                <td>
                  <button
                    className="botao-excluir"
                    onClick={() => excluirAssociacao(associacao)}
                  >
                    Desassociar
                  </button>
                </td>
              </tr>
            ))}

            {associacoesFiltradas.length === 0 && (
              <tr>
                <td colSpan="4">
                  Nenhuma associação encontrada.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {modalAberto && (
        <div className="modal-fundo">
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-associacao"
          >
            <div className="modal-cabecalho">
              <h3 id="titulo-associacao">
                Nova associação
              </h3>

              <button
                className="fechar-modal"
                disabled={salvando}
                onClick={() => setModalAberto(false)}
                aria-label="Fechar"
              >
                ×
              </button>
            </div>

            {erroFormulario && (
              <p className="mensagem-erro">
                {erroFormulario}
              </p>
            )}

            <form
              className="formulario"
              onSubmit={salvarAssociacao}
            >
              <label>
                Selecione o produto
                <select
                  value={produtoId}
                  onChange={(e) => setProdutoId(e.target.value)}
                  required
                >
                  <option value="">Escolha um produto</option>

                  {produtos.map((produto) => (
                    <option key={produto.id} value={produto.id}>
                      {produto.nome}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Selecione o fornecedor
                <select
                  value={fornecedorId}
                  onChange={(e) => setFornecedorId(e.target.value)}
                  required
                >
                  <option value="">Escolha um fornecedor</option>

                  {fornecedores.map((fornecedor) => (
                    <option
                      key={fornecedor.id}
                      value={fornecedor.id}
                    >
                      {fornecedor.nome}
                    </option>
                  ))}
                </select>
              </label>

              <div className="modal-acoes">
                <button
                  type="button"
                  className="botao-secundario"
                  disabled={salvando}
                  onClick={() => setModalAberto(false)}
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="botao-principal"
                  disabled={salvando}
                >
                  {salvando ? 'Salvando...' : 'Criar associação'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Associacoes;

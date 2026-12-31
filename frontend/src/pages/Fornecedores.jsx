
import { useEffect, useState } from 'react';

const API = 'http://localhost:3000';

const formularioInicial = {
  nome: '',
  cnpj: '',
  telefone: '',
  email: '',
  endereco: '',
  contato: ''
};

function Fornecedores() {
  const [fornecedores, setFornecedores] = useState([]);
  const [pesquisa, setPesquisa] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [modalAberto, setModalAberto] = useState(false);
  const [editando, setEditando] = useState(null);
  const [formulario, setFormulario] = useState(formularioInicial);
  const [erroFormulario, setErroFormulario] = useState('');
  const [salvando, setSalvando] = useState(false);

  async function carregarFornecedores() {
    try {
      const resposta = await fetch(`${API}/fornecedores`);

      if (!resposta.ok) {
        throw new Error('Erro ao carregar fornecedores.');
      }

      const dados = await resposta.json();
      setFornecedores(dados);
      setErro('');
    } catch {
      setErro('Não foi possível carregar os fornecedores.');
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarFornecedores();
  }, []);

  function formatarCnpj(cnpj) {
    const numeros = String(cnpj || '').replace(/\D/g, '');

    if (numeros.length !== 14) return cnpj;

    return numeros.replace(
      /^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/,
      '$1.$2.$3/$4-$5'
    );
  }

  function novoFornecedor() {
    setEditando(null);
    setFormulario({ ...formularioInicial });
    setErroFormulario('');
    setMensagem('');
    setModalAberto(true);
  }

  function editarFornecedor(fornecedor) {
    setEditando(fornecedor.id);
    setFormulario({
      nome: fornecedor.nome,
      cnpj: formatarCnpj(fornecedor.cnpj),
      telefone: fornecedor.telefone || '',
      email: fornecedor.email || '',
      endereco: fornecedor.endereco || '',
      contato: fornecedor.contato || ''
    });

    setErroFormulario('');
    setMensagem('');
    setModalAberto(true);
  }

  function alterarCampo(e) {
    const { name, value } = e.target;

    setFormulario((anterior) => ({
      ...anterior,
      [name]: value
    }));
  }

  async function salvarFornecedor(e) {
    e.preventDefault();
    setErroFormulario('');
    setSalvando(true);

    try {
      const endereco = editando
        ? `${API}/fornecedores/${editando}`
        : `${API}/fornecedores`;

      const resposta = await fetch(endereco, {
        method: editando ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formulario)
      });

      const resultado = await resposta.json();

      if (!resposta.ok) {
        throw new Error(
          resultado.mensagem || 'Erro ao salvar fornecedor.'
        );
      }

      setMensagem(
        editando
          ? 'Fornecedor atualizado com sucesso!'
          : 'Fornecedor cadastrado com sucesso!'
      );

      setModalAberto(false);
      await carregarFornecedores();
    } catch (erro) {
      setErroFormulario(erro.message);
    } finally {
      setSalvando(false);
    }
  }

  async function excluirFornecedor(fornecedor) {
    const confirmar = window.confirm(
      `Deseja excluir "${fornecedor.nome}"? As associações deste fornecedor também serão removidas.`
    );

    if (!confirmar) return;

    setErro('');
    setMensagem('');

    try {
      const resposta = await fetch(
        `${API}/fornecedores/${fornecedor.id}`,
        { method: 'DELETE' }
      );

      const resultado = await resposta.json();

      if (!resposta.ok) {
        throw new Error(
          resultado.mensagem || 'Erro ao excluir fornecedor.'
        );
      }

      setMensagem('Fornecedor excluído com sucesso!');
      await carregarFornecedores();
    } catch (erro) {
      setErro(erro.message);
    }
  }

  const fornecedoresFiltrados = fornecedores.filter(
    (fornecedor) =>
      `${fornecedor.nome} ${fornecedor.cnpj} ${formatarCnpj(fornecedor.cnpj)} ${fornecedor.contato || ''} ${fornecedor.email || ''}`
        .toLowerCase()
        .includes(pesquisa.toLowerCase())
  );

  if (carregando) {
    return <p>Carregando fornecedores...</p>;
  }

  return (
    <div className="pagina-fornecedores">

      <div className="indicadores">
        <div className="indicador lavanda">
          <span>♡ Fornecedores cadastrados</span>
          <strong>{fornecedores.length}</strong>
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
          placeholder="Pesquisar fornecedores..."
          value={pesquisa}
          onChange={(e) => setPesquisa(e.target.value)}
        />

        <button
          className="botao-principal"
          onClick={novoFornecedor}
        >
          + Novo fornecedor
        </button>
      </div>

      <div className="tabela-container">
        <table className="tabela">
          <thead>
            <tr>
              <th>Fornecedor</th>
              <th>CNPJ</th>
              <th>Telefone</th>
              <th>E-mail</th>
              <th>Endereço</th>
              <th>Contato</th>
              <th>Ações</th>
            </tr>
          </thead>

          <tbody>
            {fornecedoresFiltrados.map((fornecedor) => (
              <tr key={fornecedor.id}>
                <td>
                  <div className="produto-info">
                    <div className="produto-sem-imagem">
                      ♡
                    </div>
                    <strong>{fornecedor.nome}</strong>
                  </div>
                </td>

                <td>{formatarCnpj(fornecedor.cnpj)}</td>
                <td>{fornecedor.telefone || '—'}</td>
                <td>{fornecedor.email || '—'}</td>
                <td>{fornecedor.endereco || '—'}</td>
                <td>{fornecedor.contato || '—'}</td>

                <td>
                  <div className="acoes">
                    <button
                      className="botao-editar"
                      onClick={() => editarFornecedor(fornecedor)}
                    >
                      Editar
                    </button>

                    <button
                      className="botao-excluir"
                      onClick={() => excluirFornecedor(fornecedor)}
                    >
                      Excluir
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {fornecedoresFiltrados.length === 0 && (
              <tr>
                <td colSpan="7">
                  Nenhum fornecedor encontrado.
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
            aria-labelledby="titulo-fornecedor"
          >
            <div className="modal-cabecalho">
              <h3 id="titulo-fornecedor">
                {editando
                  ? 'Editar fornecedor'
                  : 'Novo fornecedor'}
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
              onSubmit={salvarFornecedor}
              className="formulario"
            >
              <label>
                Nome do fornecedor
                <input
                  name="nome"
                  value={formulario.nome}
                  onChange={alterarCampo}
                  required
                />
              </label>

              <label>
                CNPJ
                <input
                  name="cnpj"
                  placeholder="00.000.000/0000-00"
                  value={formulario.cnpj}
                  onChange={alterarCampo}
                  maxLength="18"
                  required
                />
              </label>

              <label>
                Telefone
                <input
                  type="tel"
                  name="telefone"
                  placeholder="(00) 00000-0000"
                  value={formulario.telefone}
                  onChange={alterarCampo}
                  required
                />
              </label>

              <label>
                E-mail
                <input
                  type="email"
                  name="email"
                  value={formulario.email}
                  onChange={alterarCampo}
                  required
                />
              </label>

              <label>
                Endereço
                <textarea
                  name="endereco"
                  value={formulario.endereco}
                  onChange={alterarCampo}
                  rows="2"
                  required
                />
              </label>

              <label>
                Pessoa de contato
                <input
                  name="contato"
                  value={formulario.contato}
                  onChange={alterarCampo}
                  required
                />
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
                  {salvando
                    ? 'Salvando...'
                    : 'Salvar fornecedor'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Fornecedores;

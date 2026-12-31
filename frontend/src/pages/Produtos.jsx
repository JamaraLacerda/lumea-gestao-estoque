
import { useEffect, useState } from 'react';

const API = 'http://localhost:3000';

const categorias = [
  'Acessórios',
  'Colecionáveis',
  'Decoração',
  'Utilidades',
  'Papelaria',
  'Pelúcias',
  'Presentes',
  'Eletrônicos',
  'Alimentos',
  'Vestuário'
];

const formularioInicial = {
  nome: '',
  descricao: '',
  preco: '',
  quantidade: '',
  codigo_barras: '',
  categoria: '',
  validade: '',
  imagem: ''
};

function Produtos() {
  const [produtos, setProdutos] = useState([]);
  const [pesquisa, setPesquisa] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [modalAberto, setModalAberto] = useState(false);
  const [editando, setEditando] = useState(null);
  const [formulario, setFormulario] = useState(formularioInicial);
  const [erroFormulario, setErroFormulario] = useState('');
  const [salvando, setSalvando] = useState(false);

  async function carregarProdutos() {
    try {
      const resposta = await fetch(`${API}/produtos`);

      if (!resposta.ok) {
        throw new Error('Erro ao carregar produtos.');
      }

      const dados = await resposta.json();
      setProdutos(dados);
      setErro('');
    } catch {
      setErro('Não foi possível carregar os produtos.');
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarProdutos();
  }, []);

  function novoProduto() {
    setEditando(null);
    setFormulario({ ...formularioInicial });
    setErroFormulario('');
    setMensagem('');
    setModalAberto(true);
  }

  function editarProduto(produto) {
    setEditando(produto.id);
    setFormulario({
      nome: produto.nome,
      descricao: produto.descricao || '',
      preco: produto.preco,
      quantidade: produto.quantidade,
      codigo_barras: produto.codigo_barras || '',
      categoria: produto.categoria || '',
      validade: produto.validade || '',
      imagem: produto.imagem || ''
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

  function selecionarImagem(e) {
    const arquivo = e.target.files[0];

    if (!arquivo) return;

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(arquivo.type)) {
      setErroFormulario('Selecione uma imagem JPG, PNG ou WEBP.');
      return;
    }

    if (arquivo.size > 2 * 1024 * 1024) {
      setErroFormulario('A imagem deve ter até 2 MB.');
      return;
    }

    const leitor = new FileReader();

    leitor.onload = () => {
      setFormulario((anterior) => ({
        ...anterior,
        imagem: leitor.result
      }));
      setErroFormulario('');
    };

    leitor.onerror = () => {
      setErroFormulario('Não foi possível ler a imagem.');
    };

    leitor.readAsDataURL(arquivo);
  }

  async function salvarProduto(e) {
    e.preventDefault();
    setErroFormulario('');
    setSalvando(true);

    const dados = {
      ...formulario,
      preco: Number(formulario.preco),
      quantidade: Number(formulario.quantidade),
      validade: formulario.validade || null,
      imagem: formulario.imagem || null
    };

    try {
      const endereco = editando
        ? `${API}/produtos/${editando}`
        : `${API}/produtos`;

      const resposta = await fetch(endereco, {
        method: editando ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(dados)
      });

      const resultado = await resposta.json();

      if (!resposta.ok) {
        throw new Error(resultado.mensagem || 'Erro ao salvar produto.');
      }

      setMensagem(
        editando
          ? 'Produto atualizado com sucesso!'
          : 'Produto cadastrado com sucesso!'
      );

      setModalAberto(false);
      await carregarProdutos();
    } catch (erro) {
      setErroFormulario(erro.message);
    } finally {
      setSalvando(false);
    }
  }

  async function excluirProduto(produto) {
    const confirmar = window.confirm(
      `Deseja realmente excluir "${produto.nome}"?`
    );

    if (!confirmar) return;

    setErro('');
    setMensagem('');

    try {
      const resposta = await fetch(
        `${API}/produtos/${produto.id}`,
        { method: 'DELETE' }
      );

      const resultado = await resposta.json();

      if (!resposta.ok) {
        throw new Error(resultado.mensagem || 'Erro ao excluir produto.');
      }

      setMensagem('Produto excluído com sucesso!');
      await carregarProdutos();
    } catch (erro) {
      setErro(erro.message);
    }
  }

  const totalUnidades = produtos.reduce(
    (total, produto) => total + Number(produto.quantidade),
    0
  );

  const valorEstoque = produtos.reduce(
    (total, produto) =>
      total + Number(produto.preco) * Number(produto.quantidade),
    0
  );

  const formatarPreco = (valor) =>
    Number(valor).toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });

  const produtosFiltrados = produtos.filter((produto) =>
    `${produto.nome} ${produto.categoria || ''} ${produto.codigo_barras || ''}`
      .toLowerCase()
      .includes(pesquisa.toLowerCase())
  );

  if (carregando) {
    return <p>Carregando produtos...</p>;
  }

  return (
    <div className="pagina-produtos">

      <div className="indicadores">
        <div className="indicador rosa">
          <span>◇ Produtos cadastrados</span>
          <strong>{produtos.length}</strong>
        </div>

        <div className="indicador lavanda">
          <span>✧ Unidades em estoque</span>
          <strong>{totalUnidades}</strong>
        </div>

        <div className="indicador creme">
          <span>♡ Valor do estoque</span>
          <strong>{formatarPreco(valorEstoque)}</strong>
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
          placeholder="Pesquisar produtos..."
          value={pesquisa}
          onChange={(e) => setPesquisa(e.target.value)}
        />

        <button
          className="botao-principal"
          onClick={novoProduto}
        >
          + Novo produto
        </button>
      </div>

      <div className="tabela-container">
        <table className="tabela">
          <thead>
            <tr>
              <th>Produto</th>
              <th>Categoria</th>
              <th>Código de barras</th>
              <th>Preço</th>
              <th>Quantidade</th>
              <th>Validade</th>
              <th>Ações</th>
            </tr>
          </thead>

          <tbody>
            {produtosFiltrados.map((produto) => (
              <tr key={produto.id}>
                <td>
                  <div className="produto-info">
                    {produto.imagem ? (
                      <img
                        src={produto.imagem}
                        alt={produto.nome}
                      />
                    ) : (
                      <div className="produto-sem-imagem">✧</div>
                    )}

                    <div>
                      <strong>{produto.nome}</strong>
                      <small>{produto.descricao}</small>
                    </div>
                  </div>
                </td>

                <td>{produto.categoria || '—'}</td>
                <td>{produto.codigo_barras || '—'}</td>
                <td>{formatarPreco(produto.preco)}</td>

                <td>
                  <span className={
                    produto.quantidade <= 5
                      ? 'estoque-baixo'
                      : 'estoque-normal'
                  }>
                    {produto.quantidade}
                  </span>
                </td>

                <td>
                  {produto.validade
                    ? produto.validade.split('-').reverse().join('/')
                    : '—'}
                </td>

                <td>
                  <div className="acoes">
                    <button
                      className="botao-editar"
                      onClick={() => editarProduto(produto)}
                    >
                      Editar
                    </button>

                    <button
                      className="botao-excluir"
                      onClick={() => excluirProduto(produto)}
                    >
                      Excluir
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {produtosFiltrados.length === 0 && (
              <tr>
                <td colSpan="7">
                  Nenhum produto encontrado.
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
            aria-labelledby="titulo-modal"
          >
            <div className="modal-cabecalho">
              <h3 id="titulo-modal">
                {editando ? 'Editar produto' : 'Novo produto'}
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
              <p className="mensagem-erro">{erroFormulario}</p>
            )}

            <form onSubmit={salvarProduto} className="formulario">

              <label>
                Nome do produto
                <input
                  name="nome"
                  value={formulario.nome}
                  onChange={alterarCampo}
                  required
                />
              </label>

              <label>
                Descrição
                <textarea
                  name="descricao"
                  value={formulario.descricao}
                  onChange={alterarCampo}
                  required
                  rows="3"
                />
              </label>

              <div className="campos-duplos">
                <label>
                  Preço (R$)
                  <input
                    type="number"
                    name="preco"
                    min="0"
                    step="0.01"
                    value={formulario.preco}
                    onChange={alterarCampo}
                    required
                  />
                </label>

                <label>
                  Quantidade
                  <input
                    type="number"
                    name="quantidade"
                    min="0"
                    step="1"
                    value={formulario.quantidade}
                    onChange={alterarCampo}
                    required
                  />
                </label>
              </div>

              <label>
                Código de barras
                <input
                  name="codigo_barras"
                  value={formulario.codigo_barras}
                  onChange={alterarCampo}
                />
              </label>                    
              <label>
                Categoria
                <select
                  value={
                    categorias.includes(formulario.categoria)
                      ? formulario.categoria
                      : formulario.categoria
                        ? 'Outro'
                        : ''
                  }
                  onChange={(e) =>
                    setFormulario((anterior) => ({
                      ...anterior,
                      categoria: e.target.value
                    }))
                  }
                  required
                >
                  <option value="">Selecione uma categoria</option>

                  {categorias.map((categoria) => (
                    <option key={categoria} value={categoria}>
                      {categoria}
                    </option>
                  ))}

                  <option value="Outro">Outro</option>
                </select>

                {formulario.categoria &&
                  !categorias.includes(formulario.categoria) && (
                    <input
                      name="categoria"
                      placeholder="Especifique a categoria"
                      value={
                        formulario.categoria === 'Outro'
                          ? ''
                          : formulario.categoria
                      }
                      onChange={(e) =>
                        setFormulario((anterior) => ({
                          ...anterior,
                          categoria: e.target.value || 'Outro'
                        }))
                      }
                      required
                    />
                  )}
              </label>

              <label>
                Validade (opcional)
                <input
                  type="date"
                  name="validade"
                  value={formulario.validade}
                  onChange={alterarCampo}
                />
              </label>

              <label>
                Imagem do produto (opcional)
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={selecionarImagem}
                />
                <small>JPG, PNG ou WEBP de até 2 MB.</small>
              </label>

              {formulario.imagem && (
                <div className="previa-imagem">
                  <img
                    src={formulario.imagem}
                    alt="Prévia do produto"
                  />

                  <button
                    type="button"
                    className="botao-excluir"
                    onClick={() =>
                      setFormulario((anterior) => ({
                        ...anterior,
                        imagem: ''
                      }))
                    }
                  >
                    Remover imagem
                  </button>
                </div>
              )}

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
                  {salvando ? 'Salvando...' : 'Salvar produto'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Produtos;


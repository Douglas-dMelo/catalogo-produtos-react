import React, { useState, useEffect } from "react";
import styles from "./FormularioProduto.module.css";

// Estado inicial do formulário
const estadoInicial = {
  nome: "",
  preco: "",
  descricao: "",
  imagem: "",
  categoria: "",
};

function FormularioProduto({ onAdicionarProduto, produtoEditando }) {
  // ================= STATES =================

  const [formDados, setFormDados] = useState(estadoInicial);
  const [erros, setErros] = useState({});
  const [enviado, setEnviado] = useState(false);

  // ================= EFFECT =================

  /**
   * Preenche o formulário quando estiver editando
   */
  useEffect(() => {
    if (produtoEditando) {
      setFormDados({
        nome: produtoEditando.nome || "",
        preco: produtoEditando.preco || "",
        descricao: produtoEditando.descricao || "",
        imagem: produtoEditando.imagem || "",
        categoria: produtoEditando.categoria || "",
      });
    } else {
      setFormDados(estadoInicial);
    }
  }, [produtoEditando]);

  // ================= HANDLERS =================

  /**
   * Atualiza os campos do formulário (controlado)
   */
  function handleChange(e) {
    const { name, value } = e.target;

    setFormDados((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Remove erro ao digitar
    if (erros[name]) {
      setErros((prev) => ({ ...prev, [name]: "" }));
    }
  }

  /**
   * Validação dos campos
   */
  function validar() {
    const novosErros = {};

    if (!formDados.nome.trim()) {
      novosErros.nome = "Nome é obrigatório.";
    }

    if (!formDados.preco) {
      novosErros.preco = "Preço é obrigatório.";
    } else if (isNaN(formDados.preco) || Number(formDados.preco) <= 0) {
      novosErros.preco = "Preço inválido.";
    }

    if (!formDados.descricao.trim()) {
      novosErros.descricao = "Descrição é obrigatória.";
    }

    return novosErros;
  }

  /**
   * Submit (ADD ou EDIT)
   */
  function handleSubmit(e) {
    e.preventDefault();

    const novosErros = validar();
    if (Object.keys(novosErros).length > 0) {
      setErros(novosErros);
      return;
    }

    const produto = {
      id: produtoEditando ? produtoEditando.id : Date.now(),
      nome: formDados.nome.trim(),
      preco: Number(formDados.preco),
      descricao: formDados.descricao.trim(),
      imagem: formDados.imagem.trim() || null,
      categoria: formDados.categoria || "Geral",
      destaque: produtoEditando?.destaque || false,
    };

    onAdicionarProduto(produto);

    setFormDados(estadoInicial);
    setErros({});
    setEnviado(true);

    setTimeout(() => setEnviado(false), 2500);
  }

  // ================= RENDER =================

  return (
    <section className={styles.secao}>
      {/* HEADER */}
      <div className={styles.cabecalho}>
        <span className={styles.label}>
          {produtoEditando ? "Editando Produto" : "Novo Produto"}
        </span>

        <h2 className={styles.titulo}>
          {produtoEditando ? "Atualizar Produto" : "Adicionar ao Catálogo"}
        </h2>

        <p className={styles.subtitulo}>
          {produtoEditando
            ? "Altere as informações do produto."
            : "Preencha os dados para cadastrar um novo produto."}
        </p>
      </div>

      {/* ALERTA */}
      {enviado && (
        <div className={styles.alertaSucesso}>
          ✓ {produtoEditando ? "Produto atualizado!" : "Produto cadastrado!"}
        </div>
      )}

      {/* FORM */}
      <form onSubmit={handleSubmit} className={styles.formulario}>
        <div className={styles.grade}>
          {/* NOME */}
          <div className={`${styles.grupo} ${styles.grupoLargo}`}>
            <label className={styles.rotulo}>Nome *</label>
            <input
              name="nome"
              value={formDados.nome}
              onChange={handleChange}
              className={`${styles.input} ${erros.nome && styles.inputErro}`}
            />
            {erros.nome && (
              <span className={styles.mensagemErro}>{erros.nome}</span>
            )}
          </div>

          {/* PREÇO */}
          <div className={styles.grupo}>
            <label className={styles.rotulo}>Preço *</label>
            <input
              name="preco"
              type="number"
              value={formDados.preco}
              onChange={handleChange}
              className={`${styles.input} ${erros.preco && styles.inputErro}`}
            />
            {erros.preco && (
              <span className={styles.mensagemErro}>{erros.preco}</span>
            )}
          </div>

          {/* CATEGORIA */}
          <div className={styles.grupo}>
            <label className={styles.rotulo}>Categoria</label>
            <select
              name="categoria"
              value={formDados.categoria}
              onChange={handleChange}
              className={styles.input}>
              <option value="">Selecione</option>
              <option value="Bebidas">Bebidas</option>
              <option value="Equipamentos">Equipamentos</option>
              <option value="Acessórios">Acessórios</option>
              <option value="Kits">Kits</option>
            </select>
          </div>

          {/* IMAGEM */}
          <div className={`${styles.grupo} ${styles.grupoLargo}`}>
            <label className={styles.rotulo}>Imagem (URL)</label>
            <input
              name="imagem"
              value={formDados.imagem}
              onChange={handleChange}
              className={styles.input}
            />
          </div>

          {/* DESCRIÇÃO */}
          <div className={`${styles.grupo} ${styles.grupoCompleto}`}>
            <label className={styles.rotulo}>Descrição *</label>
            <textarea
              name="descricao"
              value={formDados.descricao}
              onChange={handleChange}
              className={`${styles.textarea} ${erros.descricao && styles.inputErro}`}
            />
            {erros.descricao && (
              <span className={styles.mensagemErro}>{erros.descricao}</span>
            )}
          </div>
        </div>

        {/* AÇÕES */}
        <div className={styles.acoes}>
          <button
            type="button"
            className={styles.botaoSecundario}
            onClick={() => setFormDados(estadoInicial)}>
            Limpar
          </button>

          <button type="submit" className={styles.botaoPrimario}>
            {produtoEditando ? "Salvar Alterações" : "Cadastrar Produto"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default FormularioProduto;

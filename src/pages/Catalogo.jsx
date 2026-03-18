import React, { useState, useEffect } from "react";
import ProdutoCard from "../components/ProdutoCard";
import FormularioProduto from "../components/FormularioProduto";
import Loading from "../components/Loading";
import { produtosMockados } from "../data/produtos";
import styles from "./Catalogo.module.css";

function Catalogo() {
  // ================= STATES =================

  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [busca, setBusca] = useState("");
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [produtoEditando, setProdutoEditando] = useState(null);

  // ================= EFFECTS =================

  /**
   * Simula chamada de API + carrega dados do localStorage
   */
  useEffect(() => {
    const timer = setTimeout(() => {
      const dadosSalvos = localStorage.getItem("produtos");

      if (dadosSalvos) {
        const parsed = JSON.parse(dadosSalvos);
        setProdutos(parsed.length ? parsed : produtosMockados);
      } else {
        setProdutos(produtosMockados);
      }

      setCarregando(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  /**
   * Persiste produtos no localStorage
   */
  useEffect(() => {
    localStorage.setItem("produtos", JSON.stringify(produtos));
  }, [produtos]);

  // ================= FUNÇÕES =================

  /**
   * Adiciona ou atualiza um produto
   */
  function handleSalvarProduto(produto) {
    setProdutos((prev) => {
      const existe = prev.find((p) => p.id === produto.id);

      if (existe) {
        return prev.map((p) => (p.id === produto.id ? produto : p));
      }

      return [produto, ...prev];
    });

    setProdutoEditando(null);
    setMostrarFormulario(false);

    // Scroll suave até a lista
    document
      .getElementById("lista-produtos")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  /**
   * Remove produto
   */
  function handleDeletarProduto(id) {
    setProdutos((prev) => prev.filter((p) => p.id !== id));
  }

  /**
   * Inicia edição de produto
   */
  function handleEditarProduto(produto) {
    setProdutoEditando(produto);
    setMostrarFormulario(true);
  }

  // ================= FILTRO =================

  const produtosFiltrados = produtos.filter(
    (p) =>
      p.nome.toLowerCase().includes(busca.toLowerCase()) ||
      p.descricao.toLowerCase().includes(busca.toLowerCase()) ||
      (p.categoria && p.categoria.toLowerCase().includes(busca.toLowerCase())),
  );

  // ================= RENDER =================

  return (
    <div className={styles.pagina}>
      {/* HEADER */}
      <header className={styles.header}>
        <div className={styles.headerConteudo}>
          {/* 🔥 NOVA LOGO */}
          <div className={styles.logo}>
            <span className={styles.logoIcone}>☕</span>
            <div className={styles.logoTexto}>
              <h1>BeanStore</h1>
              <p>Catálogo Premium</p>
            </div>
          </div>

          {/* BOTÃO */}
          <button
            className={styles.botaoNovoHeader}
            onClick={() => {
              setMostrarFormulario((v) => !v);
              setProdutoEditando(null);
            }}>
            {mostrarFormulario ? "Fechar" : "+ Novo Produto"}
          </button>
        </div>
      </header>

      <main className={styles.main}>
        {/* FORMULÁRIO */}
        {mostrarFormulario && (
          <div className={styles.formularioContainer}>
            <FormularioProduto
              onAdicionarProduto={handleSalvarProduto}
              produtoEditando={produtoEditando}
            />
          </div>
        )}

        {/* 🔍 BUSCA ESTILIZADA */}
        <div className={styles.barraBusca}>
          <div className={styles.buscaWrapper}>
            <span className={styles.buscaIcone}>🔍</span>

            <input
              type="search"
              placeholder="Buscar produtos..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              className={styles.buscaInput}
            />

            {busca && (
              <button
                className={styles.buscaLimpar}
                onClick={() => setBusca("")}>
                ✕
              </button>
            )}
          </div>

          <span className={styles.contagem}>
            {produtosFiltrados.length} produto
            {produtosFiltrados.length !== 1 && "s"}
          </span>
        </div>

        {/* LISTA */}
        {carregando ? (
          <Loading />
        ) : produtosFiltrados.length === 0 ? (
          <div className={styles.vazio}>
            <p>Nenhum produto encontrado</p>
          </div>
        ) : (
          <div className={styles.grade} id="lista-produtos">
            {produtosFiltrados.map((produto, index) => (
              <div
                key={produto.id}
                style={{ animationDelay: `${index * 0.05}s` }}>
                <ProdutoCard
                  {...produto}
                  onDelete={handleDeletarProduto}
                  onEdit={handleEditarProduto}
                />
              </div>
            ))}
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <p>
          <strong>Douglas Melo</strong> · Catálogo de Produtos · React + Vite
        </p>
      </footer>
    </div>
  );
}

export default Catalogo;

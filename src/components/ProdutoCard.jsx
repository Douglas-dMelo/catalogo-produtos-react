import React, { useState } from "react";
import styles from "./ProdutoCard.module.css";

function ProdutoCard({
  id,
  nome,
  preco,
  imagem,
  descricao,
  categoria,
  destaque,
  onDelete,
  onEdit,
}) {
  const [imagemErro, setImagemErro] = useState(false);

  const precoFormatado = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(preco);

  return (
    <article className={`${styles.card} ${destaque ? styles.destaque : ""}`}>
      {destaque && (
        <div className={styles.badgeDestaque}>
          <span>✦ Destaque</span>
        </div>
      )}

      <div className={styles.imagemWrapper}>
        {!imagemErro ? (
          <img
            src={imagem}
            alt={nome}
            className={styles.imagem}
            onError={() => setImagemErro(true)}
          />
        ) : (
          <div className={styles.imagemPlaceholder}>
            <span className={styles.placeholderIcon}>☕</span>
          </div>
        )}

        {categoria && <span className={styles.categoria}>{categoria}</span>}
      </div>

      <div className={styles.conteudo}>
        <h3 className={styles.nome}>{nome}</h3>
        <p className={styles.descricao}>{descricao}</p>

        <div className={styles.rodape}>
          <span className={styles.preco}>{precoFormatado}</span>

          <div className={styles.acoes}>
            <button
              className={styles.botaoEditar}
              onClick={() =>
                onEdit({
                  id,
                  nome,
                  preco,
                  imagem,
                  descricao,
                  categoria,
                  destaque,
                })
              }>
              ✏️
            </button>

            <button
              className={styles.botaoDeletar}
              onClick={() => onDelete(id)}>
              🗑
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProdutoCard;

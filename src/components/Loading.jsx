import React from 'react';
import styles from './Loading.module.css';

function Loading() {
  return (
    <div className={styles.container}>
      <div className={styles.spinner}></div>
      <p className={styles.texto}>Carregando produtos...</p>
      <p className={styles.subtexto}>Buscando o melhor catálogo para você</p>
    </div>
  );
}

export default Loading;

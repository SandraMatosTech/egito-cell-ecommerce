import React from "react";
import styles from "./index.module.css";  // IMPORTANTE

const TermsModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className={styles.modalBackdrop}>
      <div className={styles.modalContent}>
        <h2 className={styles.policyTitle}>Termos de Uso</h2>
        <p className={styles.policyIntro}>
          Bem-vindo ao site Egito Cell. Este site foi criado exclusivamente para uso do proprietário, Douglas.
        </p>
        <p>
          Clientes poderão visualizar o catálogo de produtos e, caso desejem realizar uma compra, serão redirecionados para contato via WhatsApp com o Douglas.
        </p>
        <p>
          Não há cadastro de usuários nem armazenamento de dados pessoais no site. Todas as interações comerciais acontecem diretamente pelo WhatsApp.
        </p>
        <p>
          Ao utilizar este site, você concorda que não poderá criar contas, publicar conteúdos ou interagir com o sistema além da visualização dos produtos e contato via WhatsApp.
        </p>
        <p>
          O proprietário reserva-se o direito de modificar ou descontinuar o site a qualquer momento, sem aviso prévio.
        </p>
        <p className={styles.update}>Última atualização: 18 de maio de 2025</p>
        <button className={styles.closeButton} onClick={onClose}>Fechar</button>
      </div>
    </div>
  );
};

export default TermsModal;

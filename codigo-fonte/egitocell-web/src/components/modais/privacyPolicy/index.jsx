import React, { useState } from "react";
import styles from "./index.module.css";  // IMPORTANTE: importar o styles aqui!

const PrivacyModal = () => {

  const [hidden,setHidden] = useState(true);

  function concordar(){
    localStorage.setItem('terms',true);
    setHidden(false);
  };

  function fechar(){
    setHidden(false);
  };

  return (
    <>
      {hidden ? <div className={styles.modalBackdrop}>
      <div className={styles.modalContent}>
        <h2 className={styles.policyTitle}>Política de Privacidade</h2>
        <p className={styles.policyIntro}>
          O site Egito Cell não coleta ou armazena dados pessoais dos visitantes.
        </p>
        <p>
          Os clientes podem visualizar o catálogo de produtos e, para realizar compras, são redirecionados para o WhatsApp do proprietário, Douglas.
        </p>
        <p>
          Não há cadastro, coleta, armazenamento ou compartilhamento de dados pessoais através deste site.
        </p>
        <p>
          Caso você entre em contato via WhatsApp, lembre-se que essa comunicação estará sujeita às políticas do próprio WhatsApp.
        </p>
        <p className={styles.update}>Última atualização: 18 de maio de 2025</p>
        <button className={styles.closeButton} onClick={()=>{fechar()}}>Fechar</button>
        <button className={styles.concordarButton} onClick={()=>{concordar()}}>Concordar</button>
      </div>
    </div>: <></>}
    </>
  );
};

export default PrivacyModal;

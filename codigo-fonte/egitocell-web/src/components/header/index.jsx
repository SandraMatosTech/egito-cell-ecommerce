import React from "react";
import { Link } from "react-router-dom";
import styles from './index.module.css'; 
import { useNavigate } from "react-router-dom"; 

const Header = () => {

  const navigate = useNavigate();

  function realizarLogout(){
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className={styles.headerContainer}>
      <div className={styles.logoContainer} onClick={()=>{navigate('/')}}>
        <img
          src="/images/logo-header.png"
          alt="Logo da empresa"
          className={styles.mainLogo}
        />
      </div>

    
      <nav className={styles.navbar}>
        <Link to="/vendas" className={styles.navItem}>Vendas</Link>
        <Link to="/adicionar-produto" className={styles.navItem}>Adicionar produto</Link>
        <Link to="/categorias" className={styles.navItem}>Categorias</Link>
        <Link to="/estoque" className={styles.navItem}>Estoque</Link>
        <Link to="/financeiro" className={styles.navItem}>Financeiro</Link>
      </nav>


      <div className={styles.logoutContainer} onClick={()=>realizarLogout()}>
       
        <img
          src="/images/logo-logof.png"
          alt="Ícone de logout"
          className={styles.logoutLogo}
        />
      </div>

    </div>
  );
};

export default Header;

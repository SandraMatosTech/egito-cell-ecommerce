import React, { useEffect, useState } from 'react';
import { getAllCategories } from '../../services/category';
import { getAllProductsFromCategory, getAllProducts } from '../../services/product';
import styles from './index.module.css';
import PrivacyModal from "../../components/modais/privacyPolicy";
import Footer from '../../components/footer';
import { toast } from 'react-toastify';
import { FaCartShopping } from "react-icons/fa6";

export default function CatalogPage() {
  const [categorias, setCategorias] = useState([]);
  const [categoriaSelecionada, setCategoriaSelecionada] = useState('');
  const [produtos, setProdutos] = useState([]);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);

  useEffect(() => {
    const terms = localStorage.getItem('terms');
    if (!terms) {
      setShowPrivacyModal(true);
    } else {
      setShowPrivacyModal(false);
    }
    async function fetchCategorias() {
      try {
        let response = await getAllCategories();
        setCategorias(response);
      } catch (error) {
        console.error('Erro ao buscar categorias:', error);
      }
    }
    fetchCategorias();
  }, []);

  useEffect(() => {
    async function fetchProdutos() {
      if (!categoriaSelecionada) {
        const response = await getAllProducts();
        setProdutos(response);
        return;
      }
      try {
        const response = await getAllProductsFromCategory(categoriaSelecionada);
        setProdutos(response);
      } catch (error) {
        console.error('Erro ao buscar produtos:', error);
        setProdutos([]);
      }
    }
    fetchProdutos();
  }, [categoriaSelecionada]);

  function clickProduct() {
    toast.info('Clique no ícone do whatsapp e nos envie uma mensagem sobre o produto de seu interesse.', { position: 'top-right' });
  }

  return (
    <div className={styles.outsideContainer}>
      {showPrivacyModal ? <PrivacyModal /> : <></>}
      <div className={styles.imageContainer}>
        <img src="/images/logo-extended.png" alt="logo" style={{ width: '50vw', alignSelf: 'center', margin: 0, marginTop: '8vh' }} />
        <img src="/images/logo-desc.png" alt="logo" style={{ width: '20vw', alignSelf: 'center', margin: 0 }} />
      </div>
      <div className={styles.titleVenda}><FaCartShopping style={{ fontSize: '3vh' }} /><p>Produtos à venda</p></div>

      <div className={styles.sectionsWrapper}>
        <div className={styles.leftSection}>
          <h2>Categorias</h2>

          {/* Desktop: lista lateral */}
          <ul className={styles.categoryListDesktop}>
            {categorias.map((categoria) => (
              <li
                key={categoria.categoryName}
                className={categoriaSelecionada === categoria.categoryName ? styles.active : ''}
                onClick={() => setCategoriaSelecionada(categoria.categoryName)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    setCategoriaSelecionada(categoria.categoryName);
                  }
                }}
              >
                {categoria.categoryName}
              </li>
            ))}
          </ul>

          {/* Mobile: dropdown */}
          <select
            className={styles.categorySelectMobile}
            value={categoriaSelecionada}
            onChange={(e) => setCategoriaSelecionada(e.target.value)}
          >
            <option value="">Todas as categorias</option>
            {categorias.map((categoria) => (
              <option key={categoria.categoryName} value={categoria.categoryName}>
                {categoria.categoryName}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.rightSection}>
          {produtos.length === 0 && categoriaSelecionada && (
            <p>Nenhum produto encontrado nessa categoria.</p>
          )}

          <div className={styles.productsContainer}>
            {produtos.map((produto) => (
              <div key={produto.productName} className={styles.productCard} onClick={() => clickProduct()}>
                <img src={produto.image} alt={produto.productName} />
                <span>{produto.productName}</span>
                {produto.quantity <= 0 ? (
                  <span style={{ color: 'red' }}>Produto esgotado</span>
                ) : produto.quantity <= 5 ? (
                  <span style={{ color: 'orange' }}>Últimas unidades</span>
                ) : (
                  <span style={{ color: 'green' }}>Em estoque</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <a
        href="https://wa.me/5521976866762"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.whatsappButton}
        aria-label="Contato via WhatsApp"
      >
        <img src="/images/logo-whatsapp.svg" alt="WhatsApp" />
      </a>
      <Footer />
    </div>
  );
}

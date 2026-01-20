import React, { useState, useEffect } from "react";
import Header from "../../components/header";
import Footer from "../../components/footer";
import styles from "./index.module.css";
import { toast } from 'react-toastify';
import { registerProduct } from "../../services/product";
import { getAllCategories } from "../../services/category";

const AddProductPage = () => {
  const [product, setProduct] = useState({
    nome: '',
    preco: '',
    categoria: '',
    imagem: ''
  });

  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await getAllCategories();
        setCategories(res);
      } catch (err) {
        toast.error('Erro ao carregar categorias.', { position: 'top-center' });
      }
    })();
  }, []);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    setIsLoading(true);
  
    try {
      const success = await registerProduct(
        product.nome,
        parseFloat(product.preco),
        1,
        product.categoria,
        product.imagem
      );
  
      if (success) {
        toast.success('Produto adicionado com sucesso!', { position: 'top-center' });
        setProduct({ nome: '', preco: '', categoria: '', imagem: '' });
      } else {
        toast.error('Erro ao adicionar produto.', { position: 'top-center' });
      }
    } catch (err) {
      toast.error('Erro de rede ou servidor indisponível.', { position: 'top-center' });
    } finally {
      setIsLoading(false);
    }
  };  

  return (
    <div className={styles.container}>
      <Header />
      <h1 className={styles.title}>Adicionar Produto</h1>
      <main className={styles.main}>
 

        <div className={styles.content}>
          <form
            className={styles.form}
            onSubmit={handleSubmit}
          >
            <label htmlFor="nome">Nome do Produto</label>
            <input
              id="nome"
              type="text"
              name="nome"
              value={product.nome}
              onChange={handleChange}
              required
            />

            <label htmlFor="preco">Preço (ex: 350.00)</label>
            <input
              id="preco"
              type="number"
              name="preco"
              value={product.preco}
              onChange={handleChange}
              required
            />

            <label htmlFor="categoria">Categoria</label>
            <select
              id="categoria"
              name="categoria"
              value={product.categoria}
              onChange={handleChange}
              required
              className={styles.select}
            >
              <option value="">Selecione uma categoria</option>
              {categories.length > 0 &&
                categories.map((cat) => (
                  <option key={cat.id} value={cat.categoryName}>
                    {cat.categoryName}
                  </option>
                ))}
            </select>

            <label htmlFor="imagem">URL da Imagem</label>
            <input
              id="imagem"
              type="text"
              name="imagem"
              value={product.imagem}
              onChange={handleChange}
              required
            />

            <button type="submit" disabled={isLoading} className={styles.buttonAdd}>
              {isLoading ? 'Salvando...' : 'Salvar'}
            </button>
          </form>

          <div className={styles.imagePreview}>
            {product.imagem ? (
              <img src={product.imagem} alt="Preview do Produto" />
            ) : (
              <p className={styles.placeholder}>A prévia da imagem aparecerá aqui</p>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AddProductPage;

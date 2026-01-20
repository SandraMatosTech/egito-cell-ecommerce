import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '../../components/header';
import Footer from '../../components/footer';
import styles from './index.module.css';
import { toast } from 'react-toastify';
import { updateProduct } from '../../services/product';
import { getAllCategories } from '../../services/category';

const EditProductPage = () => {

  const location = useLocation();
  const state = location.state;
  const navigate = useNavigate();
  const [allCategories,setAllCategories] = useState([]);

  useEffect(()=>{
    if(!state.product.productName){
      navigate('/estoque');
    };
    (async function(){
      await getAllCategories()
      .then((res)=>{
        setAllCategories(res)
      })
      .catch(()=>{});
    })();
  },[state.product.productName,navigate]);

  const [editedProduct, setEditedProduct] = useState({
    newProductName: undefined,
    productName: state.product.productName,
    basePrice: state.product.basePrice,
    category: state.product.category,
    quantity: state.product.quantity,
    image: state.product.image
  });


  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditedProduct((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = async () => {
    if(editedProduct.newProductName === undefined && state.product.category === editedProduct.category && state.product.basePrice === editedProduct.basePrice && state.product.quantity === editedProduct.quantity && state.product.image === editedProduct.image){
      toast.error('Algum dado precisa ser alterado.',{position: 'top-center'})
    }else{
      await updateProduct(editedProduct.productName,editedProduct.newProductName,editedProduct.quantity,editedProduct.basePrice,editedProduct.image,editedProduct.category)
      .then(()=>{
        toast.success('Produto editado com sucesso!',{position: 'top-center'});
        navigate('/estoque');
      })
      .catch(()=>{
        toast.error('Ocorreu um erro ao tentar editar o produto!',{position: 'top-center'})
      });
    };
  };

  return (
    <div className={styles.outsideContainer}>
      <div className={styles.pageWrapper}>
        <Header />
        <h1>Editar Produto</h1>
        <main className={styles.pageContainer}>
          <h1 style={{ textAlign: 'center' }}>Editar produto</h1>
          <div className={styles.sectionsContainer}>
            
            <section className={styles.leftSection}>
              <div className={styles.inputRow}>
              <label htmlFor="productName">Produto em edição:</label>
                <input
                  type="text"
                  id="nome"
                  name="productName"
                  value={state.product.productName}
                  disabled={true}
                  onChange={handleChange}
                />
              </div>
              <div className={styles.inputRow}>
                <label htmlFor="newProductName">Novo nome do Produto:</label>
                <input
                  type="text"
                  id="nome"
                  name="newProductName"
                  value={editedProduct.nome}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.inputRow}>
                <label htmlFor="basePrice">Preço:</label>
                <input
                  type="number"
                  id="preco"
                  name="basePrice"
                  value={editedProduct.preco}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.inputRow}>
                <label htmlFor="quantity">Quantidade:</label>
                <input
                  type="number"
                  id="preco"
                  name="quantity"
                  value={editedProduct.preco}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.inputRow}>
                <label htmlFor="category">Categoria:</label>
                <select
                  id="categoria"
                  name="category"
                  value={editedProduct.categoria}
                  onChange={handleChange}
                >
                  <option value='' disabled>Selecione</option>
                  {allCategories.map((category)=>{
                    return <option value={category.categoryName}>{category.categoryName}</option>
                  })}
                </select>
              </div>

              <div className={styles.inputRow}>
                <label htmlFor="image">URL da Imagem:</label>
                <input
                  type="text"
                  id="imagem"
                  name="image"
                  value={editedProduct.imagem}
                  onChange={handleChange}
                />
              </div>

              <button onClick={handleSave}>Salvar</button>
            </section>

            <section className={styles.rightSection}>
              <h2>Prévia da Imagem</h2>
              {editedProduct.imagem ? (
                <img
                  src={editedProduct.imagem}
                  alt="Prévia do Produto"
                  className={styles.previewImage}
                />
              ) : (
                <p>Insira uma URL de imagem para visualizar a prévia.</p>
              )}
            </section>

          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default EditProductPage;
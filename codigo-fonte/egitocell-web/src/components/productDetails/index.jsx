import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './index.module.css';
import { useState } from 'react';
import { getAllProductsFromCategory, deleteProduct } from '../../services/product';
import { toast } from 'react-toastify';

const ProductDetails = ({ product: categoria, onClose }) => {
  const navigate = useNavigate();
  const [produtosFiltrados,setProdutosFiltrados] = useState([]);

  useEffect(()=>{
    (async function(){
      await getAllProductsFromCategory(categoria)
      .then((res)=>{
        setProdutosFiltrados(res);
      })
      .catch(()=>{setProdutosFiltrados([])});
    })();
  },[categoria]);

  const handleEdit = (produto) => {
    navigate('/editar-produto', { state: { product: produto } });
  };

  const handleDelete = async (produtoNome) => {
    const result = await deleteProduct(produtoNome)
    if(result === true){
      toast.success(`Produto ${produtoNome} deletado.`);
      window.location.reload();
    }else{
      toast.error(`Ocorreu um erro ao tentar deletar o produto ${produtoNome}`);
    };
  };

  return (
    <div className={styles.detailsContainer}>
      <h2>Produtos da categoria: {categoria}</h2>
      {produtosFiltrados.length > 0 ? <table className={styles.detailsTable}>
        <thead>
          <tr>
            <th>Categoria</th>
            <th>Nome</th>
            <th>Preço</th>
            <th>Quantidade</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {produtosFiltrados.map((produto, index) => (
            <tr key={index}>
              <td>{produto.category}</td>
              <td>{produto.productName}</td>
              <td> R$ {produto.basePrice}</td>
              <td>{produto.quantity}</td>
              <td>
                <button
                  onClick={() => handleEdit(produto)}
                  className={styles.editBtn}
                >
                  🖌️
                </button>
                <button
                  onClick={() => handleDelete(produto.productName)}
                  className={styles.deleteBtn}
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>: <p>Não há produtos cadastrados na categoria</p>}

      <div className={styles.topBar}>
        <button onClick={onClose} className={styles.closeBtn}>X</button>
      </div>
    </div>
  );
};

export default ProductDetails;

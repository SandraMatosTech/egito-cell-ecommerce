import React, { useEffect, useState } from "react";
import Header from "../../components/header";
import Footer from "../../components/footer";
import styles from './index.module.css';
import { getAllCategories, insertCategory } from "../../services/category";
import { toast } from 'react-toastify';

const CategoriesPage = () => {
  const [categoryName, setCategoryName] = useState("");
  const [categories, setCategories] = useState([]);
  
  useEffect(()=>{
    (async function(){
      await getAllCategories()
      .then((res)=>{
        setCategories(res);
      })
      .catch(()=>{});
    })();
  },[]);

  async function registerCategory() {
    const result = await insertCategory(categoryName);
    if(result){
      toast.success('Categoria registrada!',{position: 'top-center'});
      window.location.reload();
    }else{
      toast.error('Ocorreu um erro, tente novamente!',{position: 'top-center'});
    };
  };

  return (
    <div className={styles.outsideContainer}>
      <div className={styles.pageWrapper}>
        <Header />
        <main className={styles.pageContainer}>
          <h1>Categorias</h1>

          <div className={styles.sectionsContainer}>
      
            <section className={styles.leftSection}>
              <div className={styles.inputRow}>
                <label htmlFor="categoryName">Nome da categoria:</label>
                <input
                  type="text"
                  id="categoryName"
                  value={categoryName}
                  onChange={(e) => setCategoryName(e.target.value)}
                />
              </div>
              <button onClick={()=>{registerCategory()}}>Criar</button>
            </section>

    
            <section className={styles.rightSection}>
              <h2>Categorias criadas:</h2>
              <ul>
                {categories.length > 0 ? categories.map((cat, index) =>{
                  return <li key={index}>{cat.categoryName}</li> 
                }) : <p>Não há categorias cadastradas.</p>}
              </ul>
            </section>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default CategoriesPage;

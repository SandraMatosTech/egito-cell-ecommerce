
import React, { useEffect, useState } from "react";
import Header from "../../components/header";
import Footer from "../../components/footer";
import { getAllCategories } from "../../services/category";
import styles from './index.module.css';
import ProductDetails from "../../components/productDetails";

const InventoryPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [confirmedCategory, setConfirmedCategory] = useState('');
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    (async function () {
      const allCategories = await getAllCategories();
      if (allCategories) {
        setCategories(allCategories);
      }
    })();
  }, []);

  const handleConfirmCategory = () => {
    if (selectedCategory) {
      setConfirmedCategory(selectedCategory);
    }
  };

  return (
    <div className={styles.outsideContainer}>
      <div className={styles.pageWrapper}>
        <Header />
        <main className={styles.pageContainer}>
          <h1 >Estoque</h1>
          <div className={styles.sectionsWrapper}>
            <section className={styles.leftSection}>
              <form className={styles.inventoryForm}>
                <div className={styles.inputGroup}>
                  <label htmlFor="categoria">Categoria</label>
                  <select
                    id="categoria"
                    name="categoria"
                    className={styles.select}
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                  >
                    <option value="">Selecione</option>
                    {categories.map((category) => (
                      <option
                        key={category.categoryName}
                        value={category.categoryName}
                      >
                        {category.categoryName}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={handleConfirmCategory}
                  className={styles.confirmBtn}
                  disabled={!selectedCategory}
                >
                  Selecionar
                </button>
              </form>
            </section>

            <section className={styles.rightSection}>
              {confirmedCategory && (
                <div className={styles.productDetailsWrapper}>
                  <ProductDetails
                    product={confirmedCategory}
                    onClose={() => setConfirmedCategory('')}
                  />
                </div>
              )}
            </section>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default InventoryPage;
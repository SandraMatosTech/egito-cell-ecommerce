import React, { useEffect } from "react";
import Header from "../../../components/header";
import Footer from "../../../components/footer";
import styles from './index.module.css';
import { HiArrowCircleLeft, HiTrash } from "react-icons/hi";
import { useState } from "react";
import { getAllCategories } from "../../../services/category";
import { getAllProductsFromCategory } from "../../../services/product";
import { toast } from 'react-toastify';
import { useNavigate } from "react-router-dom";
import { registerSale } from "../../../services/sale";


const AddSalePage = () => {

    const [soldProducts, setSoldProducts] = useState([]);
    const [allCategories, setAllCategories] = useState([]);
    const [allProducts, setAllProducts] = useState([]);
    const [product, setProduct] = useState("");
    const [category, setCategory] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("");
    const [quantity, setQuantity] = useState(0);
    const [unitValue, setUnitValue] = useState(0);
    const [totalValue, setTotalValue] = useState(0);
    const [saleDate, setSaleDate] = useState("");
    const [saleHour, setSaleHour] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        (async function () {
            await getAllCategories()
                .then((res) => {
                    setAllCategories(res);
                })
                .catch(() => {
                });
        })();
    }, []);

    function retornar() {
        navigate('/vendas');
    };

    async function selectCategory(categoryName) {
        setCategory(categoryName);
        if (categoryName !== "") {
            await getAllProductsFromCategory(categoryName)
                .then((res) => {
                    setAllProducts(res);
                })
                .catch(() => {
                    setAllProducts([]);
                    setProduct("");
                });
        };
    };

    function selectProduct(productName) {
        setProduct(productName);
    };

    function adicionarProdutoVendido() {
        if (product !== "" && unitValue !== 0 && quantity !== 0 && category !== "") {
            if ((unitValue < 0 || quantity < 0) || (unitValue > 1000000 || quantity > 1000000)) {
                toast.error("São aceitos apenas valores positivos e menores que 1000000 nos campos quantidade e valor!", { position: 'top-center' })
            }else {
                const soldProduct = {
                    productName: product,
                    quantity: quantity,
                    unitValue: unitValue
                };
                setSoldProducts([...soldProducts, soldProduct]);
                setTotalValue(totalValue + (quantity * unitValue));
            };
        } else {
            toast.error("Os campos: Categoria, Produto, Quantidade e Valor são obrigatórios!", { position: 'top-center' });
        };
    };

    function limparProdutosVendidos() {
        setSoldProducts([]);
        setTotalValue(0);
        toast.success("Limpeza realizada com sucesso!", { position: 'top-center' });
    };

    async function registrarVenda() {
        const result = await registerSale(soldProducts, paymentMethod, totalValue, saleDate, saleHour);
        if (result === true) {
            navigate('/vendas');
            toast.success('Venda registrada!', { position: 'top-center' });
        } else {
            toast.error('Ocorreu um erro, recarregue a página e tente novamente.', { position: 'top-center' });
        }
    };

    return (
        <>
            <Header />
            <div className={styles.outsideContainer}>
                <div className={styles.vendasTitle}>
                    <div className={styles.returnButton} onClick={() => { retornar() }}>
                        <HiArrowCircleLeft style={{ color: "black", fontSize: '2vh' }} />
                        <p>Retornar</p>
                    </div>
                    <h1>Registro de venda</h1>
                </div>
                <div className={styles.pageContainer}>
                    <div className={styles.formContainer}>
                        <div>
                            <label htmlFor="products">Categoria:</label>
                            <select id="products" name="products" onChange={(e) => { selectCategory(e.currentTarget.value) }} defaultValue="">
                                <option value="">Selecione</option>
                                {allCategories.map((category) => {
                                    return <option key={category.categoryName} value={category.categoryName}>{category.categoryName}</option>
                                })}
                            </select>
                            <label htmlFor="products">Produto:</label>
                            <select id="products" name="products" disabled={category !== "" ? false : true} onChange={(e) => { selectProduct(e.currentTarget.value) }} defaultValue="">
                                <option value="">Selecione</option>
                                {allProducts.legnth !== 0 ? allProducts.map((product) => {
                                    return <option key={product.productName} value={product.productName} disabled={product.quantity <= 0}>{product.productName} {product.quantity <=0 ? '[Esgotado]' : <></>}</option>
                                }) : <></>}
                            </select>
                            <label htmlFor="quantidade">Quantidade:</label>
                            <input type="number" min="1" max="100000" step={1} id="quantidade" onChange={(e) => { setQuantity(e.currentTarget.value) }} />
                            <label htmlFor="valor">Valor de venda(unitário):</label>
                            <input type="number" min="1" max="1000000" id="valor" onChange={(e) => { setUnitValue(e.currentTarget.value) }} />
                            <button className={styles.adicionarButton} disabled={(category !== "" && product !== "" && quantity !== "" && unitValue !== "") ? false : true} onClick={() => { adicionarProdutoVendido() }}>Adicionar</button>
                        </div>
                        <div>
                            <p>Forma de pagamento:</p>
                            <div>
                                <div>
                                    <label htmlFor="pix">Pix</label>
                                    <input type="radio" id="pix" value="Pix" name="paymentMethod" style={{ accentColor: 'red' }} onClick={(e) => setPaymentMethod(e.currentTarget.value)} />
                                </div>
                                <div>
                                    <label htmlFor="crédito">Crédito</label>
                                    <input type="radio" id="crédito" value="Crédito" name="paymentMethod" style={{ accentColor: 'red' }} onClick={(e) => setPaymentMethod(e.currentTarget.value)} />
                                </div>
                                <div>
                                    <label htmlFor="débito">Débito</label>
                                    <input type="radio" id="débito" value="Débito" name="paymentMethod" style={{ accentColor: 'red' }} onClick={(e) => setPaymentMethod(e.currentTarget.value)} />
                                </div>
                                <div>
                                    <label htmlFor="dinheiro">Dinheiro</label>
                                    <input type="radio" id="dinheiro" value="Dinheiro" name="paymentMethod" style={{ accentColor: 'red' }} onClick={(e) => setPaymentMethod(e.currentTarget.value)} />
                                </div>
                            </div>
                        </div>
                        <div>
                            <p>Data(mês/dia/ano):</p>
                            <input type="date" onChange={(e) => { setSaleDate(e.currentTarget.value) }} />
                        </div>
                        <div>
                            <p>Horário(aproximado):</p>
                            <select id="horarioSelect" name="horarioSelect" onChange={(e) => { setSaleHour(e.currentTarget.value) }}>
                                <option>00:00</option>
                                <option>01:00</option>
                                <option>02:00</option>
                                <option>03:00</option>
                                <option>04:00</option>
                                <option>05:00</option>
                                <option>06:00</option>
                                <option>07:00</option>
                                <option>08:00</option>
                                <option>09:00</option>
                                <option>10:00</option>
                                <option>11:00</option>
                                <option>12:00</option>
                                <option>13:00</option>
                                <option>14:00</option>
                                <option>15:00</option>
                                <option>16:00</option>
                                <option>17:00</option>
                                <option>18:00</option>
                                <option>19:00</option>
                                <option>20:00</option>
                                <option>21:00</option>
                                <option>22:00</option>
                                <option>23:00</option>
                            </select>
                        </div>
                        <div className={styles.totalValue}>
                            <p>Valor total:</p>
                            <p>{totalValue === 0 ? 'R$ 0.00' : `R$ ${totalValue}`}</p>
                        </div>
                        <div className={styles.registrarButton} onClick={() => { registrarVenda() }}>
                            <p>Registrar</p>
                        </div>
                    </div>
                    <div className={styles.soldProducts}>
                        <div>
                            <h2>Produtos da venda:</h2>
                            <div className={styles.resetButton} onClick={() => { limparProdutosVendidos(); }}>
                                <HiTrash />
                                <p>Limpar</p>
                            </div>
                        </div>
                        <div>
                            {soldProducts.length > 0 ? soldProducts.map((soldProduct) => {
                                return <div className={styles.soldProduct}>
                                    <p>{soldProduct.productName}</p>
                                    <p>{soldProduct.quantity} unidades</p>
                                    <p>Total: R$ {soldProduct.unitValue * soldProduct.quantity}</p>
                                </div>
                            }) : <></>}
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default AddSalePage;

import React, { useEffect, useState } from "react";
import Header from "../../components/header";
import Footer from "../../components/footer";
import styles from './index.module.css';
import { HiPlusCircle } from "react-icons/hi";
import { useNavigate } from "react-router-dom";
import { getAllSales } from "../../services/sale";

const SalesPage = () => {

    const [allSales, setAllSales] = useState([]);
    const [loading,setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        (async function () {
            await getAllSales()
                .then((res) => {
                    setAllSales(res);
                    setLoading(false);
                })
                .catch(() => {setLoading(false)});
        })();
    }, []);

    function goToAddSalesPage() {
        navigate('/registrar-venda');
    };

    return (
        <>
            <Header />
            <div className={styles.outsideContainer}>
                <div className={styles.vendasTitle}>
                    <h1>Vendas</h1>
                    <div className={styles.cadastrarButton} onClick={() => { goToAddSalesPage() }}>
                        <HiPlusCircle style={{ color: "black", fontSize: '2vh' }} />
                        <p>Cadastrar nova venda</p>
                    </div>
                </div>
                <div className={styles.pageContainer}>
                    <table className={styles.salesTable}>
                        <thead>
                            <tr>
                                <th>Identificador</th>
                                <th>Forma de Pagamento</th>
                                <th>Qtd Produtos</th>
                                <th>Valor</th>
                                <th>Data</th>
                                <th>Hora</th>
                                {/* <th>Ações</th> */}
                            </tr>
                        </thead>
                        <tbody>
                            {allSales.length > 0 ? allSales.map((sale, index) => {
                                return <tr key={index}>
                                    <td>{sale.saleId}</td>
                                    <td>{sale.paymentType}</td>
                                    <td>{sale.totalProductsQuantity}</td>
                                    <td>R$ {sale.totalValue}</td>
                                    <td>{sale.saleDate}</td>
                                    <td>{sale.saleHour}</td>
                                </tr>
                            }) : <></>}
                        </tbody>
                    </table>
                    {loading ? <p style={{ marginTop: '5vh', textAlign: 'center', color:'red' }}>Loading...</p> : (allSales.length === 0 ? <p style={{ marginTop: '5vh', textAlign: 'center' }}>Nenhuma venda cadastrada</p>:<></>)}
                    
                </div>
            </div>
            <Footer />
        </>
    );
};

export default SalesPage;

import React from "react";
import styles from './index.module.css';

const FinanceComponent = ({finance})=>{
    return(
        <div className={styles.componentContainer}>
            <div className={styles.titleContainer}>
                <p>Métricas</p>
                <p>{finance.month < 10 ? `0${finance.month}` : finance.month}/{finance.year}</p>
            </div>
            <div className={styles.infoContainer}>
                <div><p><span>Total vendido:</span> R$ {finance.totalSold}</p></div>
                <div><p><span>Produtos vendidos:</span> {finance.productsSold}</p></div>
                <div><p style={finance.totalProfit > 0 ? {color: 'green'} : (finance.totalProfit < 0 ? {color: 'red'}: {})}><span style={{color: 'black'}}>Balanço:</span> R$ {(finance.totalProfit === 0 || finance.totalProfit < 0) ? finance.totalProfit : `+${finance.totalProfit}`}</p></div>
                <div><p><span>Vendas Crédito: </span> {finance.creditQuantity}</p></div>
                <div><p><span>Vendas Dinheiro: </span> {finance.moneyQuantity}</p></div>
                <div><p><span>Vendas Pix: </span> {finance.pixQuantity}</p></div>
                <div><p><span>Vendas Débito: </span> {finance.debitQuantity}</p></div>
            </div>
        </div>
    );
};

export default FinanceComponent;
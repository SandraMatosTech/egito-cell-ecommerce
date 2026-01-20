import React, { useEffect, useState } from "react";
import Header from "../../components/header";
import Footer from "../../components/footer";
import styles from './index.module.css';
import { getAllFinances } from "../../services/finance";
import FinanceComponent from "../../components/financeMonth";

const FinancePage = () => {

    const [allFinances,setAllFinances] = useState([]);


    useEffect(()=>{
        (async function () {
            await getAllFinances()
                .then((res) => {
                    setAllFinances(res);
                })
                .catch(() => { });
        })();
    },[])

    return (
        <>
            <Header />
            <div className={styles.outsideContainer}>
                <div className={styles.financeTitle}>
                    <h1>Financeiro</h1>
                </div>
                <div className={styles.pageContainer}>
                    {allFinances.map((finance)=>{
                        return <FinanceComponent finance={finance} />
                    })}
                </div>
            </div>
            <Footer />
        </>
    );
};

export default FinancePage;

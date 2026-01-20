import React from "react";
import styles from "./index.module.css";
import { useLocation } from "react-router-dom";

const Layout = (props) =>{

    const loc = useLocation().pathname;

    return(
        <div className={styles.layoutContainer}>
            {loc === '/login' ? <></>: <div>
                <p>Menu</p>
            </div>}
            <div className={styles.layoutBody}>
                {props.children}
            </div>
        </div>
    );
};

export default Layout;
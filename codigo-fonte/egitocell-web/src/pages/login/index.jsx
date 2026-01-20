import React, { useState } from "react";
import styles from './index.module.css';
import { HiLockClosed, HiUser } from "react-icons/hi";
import Footer from "../../components/footer";
import { authService } from "../../services/auth";
import { toast } from 'react-toastify';
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    
    async function login() {
        if (!email || !password) {
            toast.warning('Preencha os campos antes de tentar acessar.', { position: 'top-center' });
        } else if (email.length > 60 || password.length > 60) {
            toast.warning('O e-mail e a senha não podem ser maiores que 60 caracteres.', { position: 'top-center' });
        } else {
            const response = await authService(email, password);
            if (response) {
                toast.success('Logado com sucesso!', { position: 'top-center' });
                localStorage.setItem('token', response.token);
                navigate('/vendas');
            } else {
                toast.error('Credenciais inválidas!', { position: 'top-center' });
            }
        }
    }

    return (
        <div className={styles.outsideContainer}>
            <div className={styles.pageContainer}>
                <div className={styles.imagesContainer}>
                    <img src="/images/logo-extended.png" alt="logo" className={styles.mainLogo} />
                    <img src="/images/logo-desc.png" alt="logo desc" className={styles.subImage} />
                </div>
                <div className={styles.formContainer}>
                    <div className={styles.inputForm}>
                        <HiUser size="2.5vh" style={{ color: '#ED1E28' }} />
                        <input type="text" onChange={(e) => setEmail(e.target.value)} required />
                    </div>
                    <div className={styles.inputForm}>
                        <HiLockClosed size="2.5vh" style={{ color: '#ED1E28' }} />
                        <input type="password" onChange={(e) => setPassword(e.target.value)} required />
                    </div>
                    <button onClick={login}>Entrar</button>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default LoginPage;

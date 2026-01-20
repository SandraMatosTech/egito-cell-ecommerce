import React, { useEffect, useState } from "react";
import { checkToken } from "../../services/auth";
import { useNavigate } from "react-router-dom"; 
import { toast } from 'react-toastify';

const ProtectedRoute = (props) =>{

    const [logged,setLogged] = useState(false);
    const navigate = useNavigate();

    useEffect(()=>{
        const token = localStorage.getItem('token');
        if(!token){
            navigate('/login');
            toast.warning('Por favor, faça o login para acessar o conteúdo do sistema!',{position: 'top-center'});
        };
        (async function(){
            const response = await checkToken(token);
            if(!response){
                navigate('/login');
                localStorage.removeItem('token');
            }else{
                setLogged(true);
            };
        })();
    },[navigate]);

    return (
        <>
            {logged ? props.children : <div style={{height: '100vh',width: '100%',display: 'flex',flexDirection: 'column', rowGap: '2vh',justifyContent: 'center',alignItems: 'center'}}><img src="/images/logo-extended.png" alt="logo"/><p style={{fontSize: '2vw', color: 'red'}}>Loading...</p></div>}
        </>
    );
};

export default ProtectedRoute;
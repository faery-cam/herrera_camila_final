import { useEffect } from "react";
import Form from '../components/Form.jsx'

export default function Contact() {

    //título de la pagina en pestaña del navegador
    useEffect(() => {
        document.title = "Contacto";
    }, []);
    
    return (
        <>
            <h2>Contacto</h2>
            <Form />
        </>

    )

}
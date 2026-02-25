import { useEffect } from "react";

export default function AboutUs() {

    //título de la pagina en pestaña del navegador
    useEffect(() => {
        document.title = "Sobre nosotros";
    }, []);

    return (
        <>
            <div>
                <h2>Sobre nosotros</h2>

                <p> Este sitio fue creado por Camila Herrera en 2026 como parte de un Trabajo Práctico Final para la materia Informática General dictada por la profesora Valeria Drelichman en 2025 los días lunes de 10 a 13 hs.</p>

            </div>
        </>
    )
}
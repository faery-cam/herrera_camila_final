import { useEffect } from "react";

export default function () {

    //título de la pagina en pestaña del navegador
    useEffect(() => {
        document.title = "";
    }, []);
    return (
        <>

        </>
    )

}
import { useEffect } from "react";

export default function Home() {

    //título de la pagina en pestaña del navegador
    useEffect(() => {
        document.title = "Hope's Peak Archive";
    }, []);


        /* pantalla de entrada/carga¿?
            HOPE’S PEAK ARCHIVE
            ACCESS GRANTED

        */
    return (
        <>
            <h2> Bienvenido al archivo digital de la Academia Kibougamine.</h2>
            <p>Aquí se conservan los registros oficiales de la franquicia Danganronpa: sus juegos, adaptaciones, cronología y el legado de la esperanza y la desesperación.</p>

            <p> Navegá por los expedientes, explorá los casos y descubrí cómo comenzó el juego asesino más emblemático de las novelas visuales modernas.</p>

            <p> =======BOTONES PARA RECORRER EL SITIO=========</p>

            <p>Danganronpa (ダンガンロンパ) es una franquicia japonesa de novelas visuales creada por Kazutaka Kodaka y publicada por Spike Chunsoft desde 2010.</p>
            <p>La serie combina misterio, juicios interactivos y narrativa psicológica, consolidándose como una de las propuestas más influyentes dentro del género.
            </p>
            <p>Actualmente la franquicia incluye tres títulos principales, múltiples spin-offs, adaptaciones a anime, novelas ligeras, mangas y producciones teatrales.</p>
            <p>El último título principal, Danganronpa V3: Killing Harmony, se lanzó en Japón el 12 de enero de 2017 y mundialmente el 26 de septiembre del mismo año.</p>
            <p>En 2021 se publicó una colección para Nintendo Switch que incluyó un nuevo spin-off, Danganronpa S: Ultimate Summer Camp, ampliando la presencia de la saga en plataformas modernas.</p>
            <h4>"En un mundo donde la esperanza y la desesperación se enfrentan constantemente, Danganronpa desafía al jugador a descubrir la verdad detrás de cada caso… incluso cuando esa verdad puede ser más devastadora que la mentira.""</h4>
        </>

    )
}


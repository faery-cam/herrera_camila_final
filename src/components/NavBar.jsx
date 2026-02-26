import { Link } from "react-router-dom"
import { useState, useEffect } from "react"
import navLinks from "../data/navLinks";

export default function NavBar({ isOpen, close }) {

    /*guarda un bool por cada sección según si está abierta su subsección o no*/
    const [openSections, setOpenSections] = useState({});

    /*cambia el valor del estado de openSections */
    const toggleSection = (label) => {
        setOpenSections(prev => ({
            ...prev,
            [label]: !prev[label]
        }))
    }

    /*cierra todas las subsecciones al cerrar el navegador */
    useEffect(() => {
        if (!isOpen) {
            setOpenSections({})
        }
    }, [isOpen]);

    return (
        <>
            <nav className={`${isOpen ? "open" : ""}`}>
                <button onClick={close}>X</button>

                {/*recorre cada página y la crea dentro del navegador */}
                {navLinks.map((page) => {

                    const hasChildren = page.children?.length > 0; {/*revisa si la pág actual tiene hijos/subsecciones */ }
                    const isExpanded = openSections[page.label]; {/*tiene guardado un bool, con esto desp cambiamos el caracter para abrir/cerrar sección */ }

                    return (

                        <div key={page.label}>
                            <Link to={page.path} onClick={close}>
                                {page.label}
                            </Link>

                            {/*recorre subpáginas (si tiene) y crea un botón para abrir/cerrar */}
                            {hasChildren && (
                                <button onClick={() => toggleSection(page.label)}>{isExpanded ? '-' : '+'}</button>
                            )}

                            {/*si se abre la sección muestra las subpáginas*/}
                            {hasChildren && isExpanded && (
                                <div>
                                    {page.children.map(child => (
                                        <Link key={child.path} to={child.path} onClick={close}>
                                            {child.label}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    )
                })}
            </nav >
        </>
    )
}
import { Link } from "react-router-dom"
import { useState, useEffect } from "react"
import { X, ChevronDown } from "lucide-react";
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
            <nav className={`nav ${isOpen ? "open" : ""}`}>

                <div className="overlay" onClick={close} >

                    <div className="panel second-font" onClick={(e) => e.stopPropagation()}>

                        <div className="relative">
                            <button onClick={close} className="fixed right-3.5 top-4.5">
                                <X size={28} />
                            </button>

                            <div className="mt-5 ml-3">

                                {/*recorre cada página y la crea dentro del navegador */}
                                {navLinks.map((page) => {

                                    const hasChildren = page.children?.length > 0; {/*revisa si la pág actual tiene hijos/subsecciones */ }
                                    const isExpanded = openSections[page.label]; {/*tiene guardado un bool, con esto desp cambiamos el caracter para abrir/cerrar sección */ }

                                    return (

                                        <div key={page.label} >
                                            <div className="flex items-center my-1.5">
                                                <Link to={page.path} onClick={close}>
                                                    {page.label}
                                                </Link>

                                                {/*recorre subpáginas (si tiene) y crea un botón para abrir/cerrar */}
                                                {hasChildren && (
                                                    <button className={`nav-arrow-button ${isExpanded ? "-rotate-180" : ""}`} onClick={() => toggleSection(page.label)}><ChevronDown size={16}/></button>
                                                )}
                                            </div>
                                            {/*si se abre la sección muestra las subpáginas*/}
                                            {hasChildren && isExpanded && (
                                                <div className="ml-4 flex flex-col gap-1">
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
                            </div>
                        </div>
                    </div>
                </div>
            </nav >
        </>
    )
}
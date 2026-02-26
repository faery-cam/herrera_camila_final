import { Link } from "react-router-dom"
import { useState, useEffect } from "react"
import navLinks from "../data/navLinks";

export default function NavBar({ isOpen, close }) {

    const [openSections, setOpenSections] = useState({});

    const toggleSection = (label) => {
        setOpenSections(prev => ({
            ...prev,
            [label]: !prev[label]
        }))
    }

    useEffect(() => {
        if (!isOpen) {
            setOpenSections({})
        }
    }, [isOpen]);

    return (
        <>
            <nav className={`${isOpen ? "open" : ""}`}>
                <button onClick={close}>X</button>

                {navLinks.map((page) => {

                    const hasChildren = page.children?.length > 0;
                    const isExpanded = openSections[page.label];

                    return (

                        <div key={page.label}>
                            <Link to={page.path} onClick={close}>
                                {page.label}
                            </Link>
                            {hasChildren && (
                                <button onClick={() => toggleSection(page.label)}>{isExpanded ? '-' : '+'}</button>
                            )}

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
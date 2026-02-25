import { Link } from "react-router-dom"
import { useState } from "react"


export default function NavBar({ isOpen, close }) {

    const [isPageOpen, setPageOpen] = useState(false);

    return (
        <>
            <nav>
                <div>
                    <button onClick={close}>X</button>

                    <Link to='/' onClick={close}>Home</Link>
                    <div>
                        <button onClick={() => setPageOpen(prev => !prev)}>{isPageOpen ? '-' : '+'}</button>
                        <Link to='/galeria'>Galería</Link>

                        {isPageOpen && (
                            <Link to='/ost' onClick={close}>OST</Link>
                        )}

                    </div>
                    <Link to='/contacto' onClick={close}>Contacto</Link>

                </div>

            </nav>
        </>
    )
}
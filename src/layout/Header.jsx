import useNav from "../hooks/useNav.js";
import NavBar from "../components/NavBar.jsx"

export default function Header() {

    const { isOpen, toggle, close } = useNav();

    return (
        <>
            <header>
                <div>

                    <h1>Hope's Peak Archive</h1>

                    <button onClick={toggle}></button>
                </div>

            </header>
            
            <NavBar isOpen={isOpen} close={close} />
        </>
    )
}
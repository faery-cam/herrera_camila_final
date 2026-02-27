import useNav from "../hooks/useNav.js";
import NavBar from "../components/NavBar.jsx"
import { Menu } from "lucide-react";

export default function Header() {

    const { isOpen, toggle, close } = useNav();

    return (
        <>
            <header className="header">
                <div className="relative flex items-center justify-between px-4 py-2">

                    <h1>Hope's Peak Archive</h1>

                    <button onClick={toggle}>
                        <Menu size={24}/>
                    </button>
                </div>

            </header>

            <NavBar isOpen={isOpen} close={close} />
        </>
    )
}
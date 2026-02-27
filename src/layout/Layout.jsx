import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout() {
    return (

        <>
            <Header />

            <main className="container-base pt-16"> {/*padding para compensar el espacio q ocupa el header */}
                <Outlet />
            </main>

            <Footer />
        </>
    )
}
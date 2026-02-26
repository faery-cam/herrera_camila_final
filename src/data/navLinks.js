const navLinks = [
    {
        label: "Home",
        path: "/"
    },
    {
        label: "Galería",
        path: "/galeria",
        children: [
            {
                label: "OST",
                path: "/galeria/ost"
            }
        ]
    },
    {
        label: "Contacto",
        path: "/contacto"
    },
    {
        label: "Franquicia",
        path: "/franquicia",
        children: [
            {
                label: "Linea de tiempo",
                path: "/franquicia/timeline",
            }
        ]
    },
]

export default navLinks;
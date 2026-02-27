const navLinks = [
    {
        label: "Home",
        path: "/"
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
    {
        label: "Juegos de Danganronpa",
        path: "/danganronpa-games",
        children: [
            {
                label: "Ficha técnica",
                path: "/danganronpa-games/ficha",
            }
        ]
    },
    {
        label: "Personajes",
        path: "/personajes",
        children: [
            {
                label: "Protagonistas",
                path: "/personajes/protagonistas",
            }
        ]
    },
    {
        label: "Galería",
        path: "/galeria",
        children: [
            {
                label: "OST",
                path: "/galeria/ost"
            },
            {
                label: "Ejecuciones",
                path: "/galeria/ejecuciones"
            }
        ]
    },
    {
        label: "Juego",
        path: "/juego"
    },
    {
        label: "Desarrolladora",
        path: "/spike-chunsoft",
        children: [
            {
                label: "Otros juegos",
                path: "/spike-chunsoft/mas-juegos",
            }
        ]
    },
    {
        label: "Contacto",
        path: "/contacto"
    },
    {
        label: "Sobre nosotros",
        path: "/sobre-nosotros"
    },
]

export default navLinks;
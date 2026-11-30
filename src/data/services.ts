export const services = [
    {
        id: "landing-pages",
        name: "Landing pages",
        label: "Conversión",
        image: "/ICONs/documento.png",
        imageAlt: "Documento, icono de landing pages",
        description:
            "Presenta una oferta concreta y ayuda a que quienes llegan desde una campaña entiendan cuál es el siguiente paso.",
    },
    {
        id: "corporate-websites",
        name: "Páginas web corporativas",
        label: "Presencia digital",
        image: "/ICONs/la-red.png",
        imageAlt: "Red, icono de páginas web corporativas",
        description:
            "Explica quién eres, qué ofrece tu empresa y cómo contactarte en un sitio claro y profesional.",
    },
    {
        id: "digital-catalogs",
        name: "Catálogos digitales",
        label: "Tus productos",
        image: "/ICONs/documento.png",
        imageAlt: "Documento, icono de catálogos digitales",
        description:
            "Organiza tus productos o servicios en una vitrina digital fácil de consultar desde distintos dispositivos.",
    },
    {
        id: "online-stores",
        name: "Tiendas virtuales",
        label: "Ventas online",
        image: "/ICONs/carro-de-la-compra.png",
        imageAlt: "Carro de compras, icono de tiendas virtuales",
        description:
            "Presenta tus productos y facilita su compra en línea con una solución pensada para las necesidades de tu negocio.",
    },
] as const;

export type ServiceId = (typeof services)[number]["id"];

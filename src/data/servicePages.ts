export interface ServicePageContent {
    path: string;
    title: string;
    description: string;
    serviceName: string;
    keyword: string;
    heroText: string;
    whatsappMessage: string;
    visual: {
        eyebrow: string;
        title: string;
        details: string[];
        action: string;
    };
    definition: {
        eyebrow: string;
        title: string;
        paragraphs: string[];
    };
    audience: {
        eyebrow: string;
        title: string;
        intro: string;
        items: string[];
        note: string;
    };
    features: {
        eyebrow: string;
        title: string;
        intro: string;
        items: string[];
        note: string;
    };
    process: Array<{ title: string; description: string }>;
    materials: string[];
    materialsNote: string;
    qualityIntro: string;
    faqs: Array<{ question: string; answer: string }>;
    ctaTitle: string;
    ctaText: string;
}

export const corporateWebsitePage: ServicePageContent = {
    path: "/servicios/paginas-web-corporativas/",
    title: "Diseño de Páginas Web Corporativas en Colombia | infiCode",
    description:
        "Diseño y desarrollo de páginas web corporativas para empresas en Colombia. Presenta tu organización, servicios y canales de contacto en un sitio a tu medida.",
    serviceName: "Diseño y desarrollo de páginas web corporativas",
    keyword: "Diseño de páginas web corporativas en Colombia",
    heroText:
        "En infiCode diseñamos y desarrollamos páginas web corporativas para empresas que quieren presentar su organización, explicar sus servicios y facilitar el contacto desde un sitio propio. Cada propuesta se adapta a sus objetivos, contenido e identidad visual.",
    whatsappMessage:
        "Hola, infiCode. Estoy interesado/a en una página web corporativa para mi empresa y quisiera recibir asesoría.",
    visual: {
        eyebrow: "Perfil de empresa",
        title: "Lo que tu empresa ofrece",
        details: ["Servicios y experiencia", "Información organizada"],
        action: "Contáctanos",
    },
    definition: {
        eyebrow: "Una presencia propia para tu empresa",
        title: "¿Qué es una página web corporativa?",
        paragraphs: [
            "Es un sitio web que reúne información importante de una empresa: quién es, qué ofrece, cómo trabaja y por qué medios pueden contactarla sus públicos. La estructura y las secciones se definen de acuerdo con la organización y sus objetivos.",
            "A diferencia de una landing page, que se concentra en una oferta y una acción concreta, una web corporativa puede presentar varias áreas, servicios, experiencia y formas de contacto. Tener un sitio propio permite centralizar esa información y compartirla desde un canal digital de la empresa.",
        ],
    },
    audience: {
        eyebrow: "Para organizaciones con distintas necesidades",
        title: "Una web empresarial que explica lo que haces",
        intro:
            "El diseño web empresarial puede ser útil para compañías y negocios de Colombia que necesitan una presencia digital más amplia que una página enfocada en una sola campaña.",
        items: [
            "Empresas que quieren explicar su trayectoria, actividad y propuesta.",
            "Negocios que ofrecen varios servicios o líneas de producto.",
            "Organizaciones que necesitan reunir en un lugar sus datos y canales de contacto.",
            "Equipos que desean presentar proyectos, experiencia o información institucional.",
            "Empresas que buscan una página web profesional alineada con su identidad.",
        ],
        note:
            "La arquitectura se define con cada cliente: no hay una cantidad fija de secciones ni una plantilla única para todos.",
    },
    features: {
        eyebrow: "Contenido y funciones según el alcance",
        title: "¿Qué puede incluir el sitio de tu empresa?",
        intro:
            "Creamos una estructura que ayude a comprender la empresa y encontrar información relevante. Las funciones se acuerdan según las necesidades del proyecto.",
        items: [
            "Diseño visual personalizado con los elementos disponibles de la marca.",
            "Secciones para presentar la empresa, sus servicios, experiencia y contacto.",
            "Navegación organizada para recorrer la información del sitio.",
            "Diseño adaptable a celulares, tablets y computadores.",
            "Formularios de contacto y botones de WhatsApp, si el proyecto los requiere.",
            "Enlaces e integración con perfiles de redes sociales.",
            "Configuración de herramientas de analítica como Google Analytics, según alcance.",
            "SEO básico en la estructura y el contenido.",
            "Asesoría para dominio y hosting, y configuración posterior.",
        ],
        note:
            "Las secciones y las integraciones se definen contigo. No se asume que todas estén incluidas en cada proyecto.",
    },
    process: [
        {
            title: "Conocemos tu empresa",
            description:
                "Conversamos sobre la organización, sus objetivos, públicos, servicios, identidad visual y la información que necesita comunicar.",
        },
        {
            title: "Diseñamos un prototipo visual",
            description:
                "Preparamos una propuesta con secciones que permita visualizar cómo se presentará la empresa y cómo se recorrerá su sitio.",
        },
        {
            title: "Revisamos y aprobamos la propuesta",
            description:
                "Puedes pedir ajustes, agregar secciones o quitar las que no necesitas. No comenzamos el desarrollo hasta que apruebes el diseño.",
        },
        {
            title: "Preparamos los textos",
            description:
                "Con el diseño aprobado, solicitamos la información para cada sección. Puedes proporcionarla y podemos ayudarte con la redacción cuando sea necesario.",
        },
        {
            title: "Desarrollamos la página corporativa",
            description:
                "Convertimos el diseño aprobado en un sitio funcional y adaptable a móviles, tablets y computadores. Optimizamos las imágenes disponibles.",
        },
        {
            title: "Configuramos dominio y hosting",
            description:
                "Te asesoramos durante la adquisición y posteriormente configuramos el dominio y el hosting del proyecto.",
        },
        {
            title: "Evaluamos y entregamos",
            description:
                "Probamos la visualización, los elementos desarrollados y la carga del sitio; también realizamos la evaluación técnica antes de entregar.",
        },
    ],
    materials: [
        "Logo, paleta de colores y tipografía de la empresa, si están disponibles.",
        "Información sobre la empresa, sus servicios, experiencia y objetivos.",
        "Textos, fotografías e imágenes que quieras compartir.",
        "Datos de contacto y enlaces a redes sociales.",
    ],
    materialsNote:
        "No necesitas tener todos los materiales listos para conversar. Podemos orientarte y ayudarte con la redacción cuando lo necesites.",
    qualityIntro:
        "Optimizamos las imágenes para favorecer una carga eficiente. Antes de entregar, evaluamos el sitio con Google Lighthouse y PageSpeed Insights en SEO, accesibilidad, rendimiento y buenas prácticas.",
    faqs: [
        {
            question: "¿En qué se diferencia una web corporativa de una landing page?",
            answer:
                "La web corporativa puede reunir distintas áreas de la empresa, servicios, experiencia e información de contacto. Una landing page se enfoca en una oferta y una acción concreta.",
        },
        {
            question: "¿Qué secciones puede tener una página web empresarial?",
            answer:
                "Puede incluir información de la empresa, servicios, experiencia y canales de contacto, entre otras secciones que tengan sentido para el negocio. Se proponen y aprueban antes del desarrollo.",
        },
        {
            question: "¿El diseño se adapta a celulares?",
            answer:
                "Sí. Desarrollamos el sitio para móviles, tablets y computadores y verificamos su visualización antes de entregarlo.",
        },
        {
            question: "¿infiCode ayuda con el dominio y el hosting?",
            answer:
                "Sí. Te asesoramos durante la compra y después nos encargamos de configurar el dominio y el hosting.",
        },
        {
            question: "¿Debo entregar todos los textos e imágenes?",
            answer:
                "No. Comparte la información y los recursos que tengas disponibles. Podemos orientarte y ayudarte con la redacción cuando sea necesario.",
        },
        {
            question: "¿La página corporativa tendrá un diseño personalizado?",
            answer:
                "Sí. Primero preparamos un prototipo visual adaptado al proyecto. Puedes revisarlo y solicitar ajustes antes de aprobar el diseño y comenzar el desarrollo.",
        },
        {
            question: "¿Se pueden integrar formularios, WhatsApp o redes sociales?",
            answer:
                "Podemos desarrollar formularios y enlaces de contacto o redes según las necesidades del sitio y el alcance que acordemos.",
        },
        {
            question: "¿La página incluye SEO?",
            answer:
                "El proyecto puede contemplar SEO básico en la estructura y el contenido. No implica una garantía de posiciones en Google ni de resultados comerciales.",
        },
        {
            question: "¿Cómo se evalúa técnicamente el sitio?",
            answer:
                "Antes de entregarlo usamos Google Lighthouse y PageSpeed Insights para evaluar SEO, accesibilidad, rendimiento y buenas prácticas. El compromiso de 90/100 es sobre la puntuación global; procuramos que cada categoría también supere 90.",
        },
        {
            question: "¿Qué cubre la garantía y qué pasa si luego quiero cambios?",
            answer:
                "La garantía cubre visualización en distintos dispositivos, revisión de escritura, funcionamiento de los elementos desarrollados y carga correcta. No incluye secciones nuevas fuera del diseño y alcance aprobados.",
        },
    ],
    ctaTitle: "Dale a tu empresa un espacio propio en la web.",
    ctaText:
        "Cuéntanos qué información necesitas presentar y te orientamos para definir una página corporativa adecuada a tu organización.",
};

export const digitalCatalogPage: ServicePageContent = {
    path: "/servicios/catalogos-digitales/",
    title: "Diseño de Catálogos Digitales en Colombia | infiCode",
    description:
        "Creamos catálogos digitales para negocios y empresas en Colombia. Organiza tus productos y facilita consultas y pedidos por WhatsApp desde distintos dispositivos.",
    serviceName: "Diseño y desarrollo de catálogos digitales",
    keyword: "Diseño de catálogos digitales en Colombia",
    heroText:
        "En infiCode diseñamos catálogos digitales para negocios y empresas en Colombia que necesitan mostrar sus productos de forma clara y facilitar las consultas y los pedidos. Organizamos la información y los medios de contacto de acuerdo con cada proyecto.",
    whatsappMessage:
        "Hola, infiCode. Estoy interesado/a en crear un catálogo digital para mi negocio y quisiera recibir asesoría.",
    visual: {
        eyebrow: "Catálogo de productos",
        title: "Encuentra lo que buscas",
        details: ["Producto y descripción", "Consulta por WhatsApp"],
        action: "Consultar producto",
    },
    definition: {
        eyebrow: "Tus productos, organizados en línea",
        title: "¿Qué es un catálogo digital?",
        paragraphs: [
            "Es una página web donde un negocio presenta sus productos mediante fotografías, descripciones y, cuando corresponda, precios. Puede organizarse por categorías para que las personas encuentren y consulten lo que les interesa.",
            "Un catálogo virtual facilita compartir la oferta y abrir una conversación para solicitar información o realizar un pedido, por ejemplo, mediante WhatsApp. A diferencia de una tienda virtual, no supone por sí mismo un carrito de compras ni pagos en línea.",
        ],
    },
    audience: {
        eyebrow: "Una vitrina digital para tu oferta",
        title: "Presenta productos y facilita las consultas",
        intro:
            "Un catálogo digital puede servir a negocios y empresas que quieren compartir su oferta en línea y recibir pedidos o consultas sin presentar el catálogo como una tienda con pagos integrados.",
        items: [
            "Negocios con productos que sus clientes suelen consultar antes de pedir.",
            "Empresas que desean compartir una selección organizada de su oferta.",
            "Marcas que necesitan mostrar fotografías e información de sus productos.",
            "Comercios que quieren facilitar pedidos y consultas por WhatsApp.",
            "Emprendimientos que necesitan una vitrina digital accesible desde el celular.",
        ],
        note:
            "Las categorías, los datos de producto y el recorrido de consulta se ajustan a la oferta y al alcance definido con cada cliente.",
    },
    features: {
        eyebrow: "Una presentación clara de la oferta",
        title: "¿Cómo puede organizarse tu catálogo?",
        intro:
            "El catálogo se diseña para mostrar productos y facilitar el contacto. La información visible y las funciones dependen de lo que necesite el negocio.",
        items: [
            "Diseño personalizado de acuerdo con la identidad visual del negocio.",
            "Fotografías, descripciones y precios cuando corresponda.",
            "Organización de productos por categorías acordadas.",
            "Diseño adaptable para consultar el catálogo en celulares, tablets y computadores.",
            "Botones para preguntar por un producto o iniciar un pedido por WhatsApp.",
            "Datos de contacto y enlaces a redes sociales.",
            "Optimización de imágenes para favorecer una carga eficiente.",
            "SEO básico y herramientas de medición cuando formen parte del alcance.",
            "Asesoría para adquirir y configuración de dominio y hosting.",
        ],
        note:
            "El catálogo muestra productos y facilita consultas o pedidos. No se presenta como un sistema de pagos, inventario o administración interna salvo que esas funciones se definan expresamente para un proyecto.",
    },
    process: [
        {
            title: "Conocemos tu negocio y tus productos",
            description:
                "Revisamos qué ofreces, a quién va dirigido, cómo quieres recibir consultas y qué información tienes disponible.",
        },
        {
            title: "Proponemos la estructura del catálogo",
            description:
                "Preparamos un prototipo visual para mostrar cómo se verán los productos, sus datos y las posibles categorías.",
        },
        {
            title: "Revisas y apruebas el diseño",
            description:
                "Puedes solicitar ajustes, agregar o quitar secciones antes de aprobar. El desarrollo no comienza hasta que el diseño esté aprobado.",
        },
        {
            title: "Reunimos la información de producto",
            description:
                "Después de aprobar el diseño, solicitamos textos e imágenes para las secciones acordadas. Podemos orientarte con la redacción.",
        },
        {
            title: "Desarrollamos el catálogo digital",
            description:
                "Construimos el catálogo aprobado, organizado para presentar los productos y facilitar el contacto desde diferentes dispositivos.",
        },
        {
            title: "Configuramos dominio y hosting",
            description:
                "Te asesoramos durante su compra y después configuramos el dominio y el hosting para el sitio.",
        },
        {
            title: "Evaluamos antes de entregar",
            description:
                "Verificamos la presentación de los productos, los elementos de contacto y la carga; además realizamos las evaluaciones técnicas.",
        },
    ],
    materials: [
        "Logo, colores y tipografía de marca, si los tienes.",
        "Fotografías y nombres de los productos que quieras mostrar.",
        "Descripciones y precios, cuando corresponda.",
        "Categorías, datos de contacto y enlaces a redes sociales.",
    ],
    materialsNote:
        "No es necesario tener el contenido completo para iniciar una conversación. Podemos orientarte y ayudar con la redacción de la información que necesites.",
    qualityIntro:
        "Preparamos las imágenes para priorizar una carga eficiente. Antes de la entrega evaluamos SEO, accesibilidad, rendimiento y buenas prácticas con Google Lighthouse y PageSpeed Insights.",
    faqs: [
        {
            question: "¿Qué es un catálogo digital para un negocio?",
            answer:
                "Es una página web que organiza y presenta productos con información como fotografías, descripciones y precios cuando corresponda, y ayuda a que el cliente consulte o realice un pedido.",
        },
        {
            question: "¿En qué se diferencia de una tienda virtual?",
            answer:
                "El catálogo sirve para mostrar productos y facilitar consultas o pedidos. Una tienda virtual puede incorporar un carrito de compras y un flujo de compra con pagos, según su implementación.",
        },
        {
            question: "¿Cómo se muestran los productos?",
            answer:
                "La presentación puede incluir fotografías, nombres, descripciones y precios cuando aplique. La información y la composición se definen en el diseño aprobado.",
        },
        {
            question: "¿Cómo pueden hacer pedidos mis clientes?",
            answer:
                "El catálogo puede incluir botones de contacto, por ejemplo, para consultar o iniciar un pedido por WhatsApp. El mecanismo se define de acuerdo con las necesidades del proyecto.",
        },
        {
            question: "¿Puedo organizar los productos por categorías?",
            answer:
                "Sí. Podemos proponer categorías para ordenar la oferta, según la cantidad y el tipo de productos que quieras presentar.",
        },
        {
            question: "¿El catálogo incluye WhatsApp?",
            answer:
                "Es posible incluir botones para facilitar consultas o pedidos por WhatsApp si esa opción forma parte del alcance acordado.",
        },
        {
            question: "¿Cómo actualizo la información del catálogo?",
            answer:
                "La forma de actualizarlo depende de la solución definida para tu proyecto. No se asume que incluya un panel de administración; ese alcance debe acordarse.",
        },
        {
            question: "¿El catálogo se adapta a celulares?",
            answer:
                "Sí. Se diseña para móviles, tablets y computadores y se revisa su visualización antes de entregarlo.",
        },
        {
            question: "¿infiCode configura el dominio y el hosting?",
            answer:
                "Te asesoramos en la compra del dominio y el hosting y luego nos encargamos de configurarlos.",
        },
        {
            question: "¿Cómo es la evaluación técnica y qué cubre la garantía?",
            answer:
                "Antes de entregar evaluamos SEO, accesibilidad, rendimiento y buenas prácticas con Google Lighthouse y PageSpeed Insights. La garantía incluye visualización, revisión de escritura, funcionamiento y carga; no agrega secciones fuera del alcance aprobado. El mínimo garantizado de 90/100 corresponde al puntaje global.",
        },
    ],
    ctaTitle: "Haz que consultar tus productos sea más sencillo.",
    ctaText:
        "Hablemos de tu oferta y de cómo organizar un catálogo digital que ayude a tus clientes a encontrar lo que buscan.",
};

export const onlineStorePage: ServicePageContent = {
    path: "/servicios/tiendas-virtuales/",
    title: "Diseño de Tiendas Virtuales en Colombia | infiCode",
    description:
        "Diseñamos tiendas virtuales para negocios y empresas en Colombia. Presenta tus productos y define una experiencia de compra online según las necesidades de tu proyecto.",
    serviceName: "Diseño y desarrollo de tiendas virtuales",
    keyword: "Diseño de tiendas virtuales en Colombia",
    heroText:
        "En infiCode diseñamos y desarrollamos tiendas virtuales para negocios y empresas que quieren presentar sus productos y gestionar compras por Internet. Definimos contigo la experiencia de compra y las funcionalidades que correspondan al alcance del proyecto.",
    whatsappMessage:
        "Hola, infiCode. Estoy interesado/a en desarrollar una tienda virtual para mi negocio y quisiera recibir asesoría.",
    visual: {
        eyebrow: "Tienda online",
        title: "Explora y compra",
        details: ["Productos por categoría", "Carrito de compras"],
        action: "Continuar compra",
    },
    definition: {
        eyebrow: "Una experiencia para comprar en línea",
        title: "¿Qué es una tienda virtual?",
        paragraphs: [
            "Una tienda virtual es un sitio web que presenta productos y permite a los clientes avanzar por un proceso de compra en Internet. Según las necesidades del negocio, puede contemplar categorías, carrito de compras y opciones de pago integradas.",
            "A diferencia de un catálogo digital, que organiza productos para facilitar consultas y pedidos, una tienda online puede incorporar un flujo de compra. Las funciones, integraciones y condiciones de ese flujo se definen y acuerdan para cada proyecto.",
        ],
    },
    audience: {
        eyebrow: "Venta de productos por Internet",
        title: "Una tienda online pensada para tu operación",
        intro:
            "El diseño de e-commerce puede ser una opción para negocios y empresas en Colombia que quieren presentar sus productos y ofrecer a sus clientes una forma de compra a través de la web.",
        items: [
            "Negocios que desean ofrecer sus productos en un canal online.",
            "Empresas que necesitan organizar su catálogo para facilitar la exploración.",
            "Marcas que quieren ofrecer un recorrido de compra desde distintos dispositivos.",
            "Comercios que requieren evaluar opciones de carrito y pago según su operación.",
            "Equipos que necesitan acordar integraciones antes de desarrollar su tienda.",
        ],
        note:
            "La solución se define con base en tus productos, el proceso de compra que necesitas y las integraciones acordadas; no todas las funciones se incluyen automáticamente.",
    },
    features: {
        eyebrow: "Funcionalidades definidas contigo",
        title: "Elementos de una tienda virtual",
        intro:
            "Diseñamos una experiencia de compra clara y adaptada al negocio. El carrito, los pagos y otras integraciones dependen de los requerimientos y del alcance acordado.",
        items: [
            "Diseño visual personalizado para la marca y la experiencia que busca ofrecer.",
            "Presentación de productos con fotografías, descripciones y datos definidos.",
            "Organización del catálogo en categorías acordadas.",
            "Carrito de compras, si forma parte de la solución definida.",
            "Posibilidad de integrar pasarelas de pago seleccionadas para el proyecto.",
            "Diseño adaptable a celulares, tablets y computadores.",
            "Canales de contacto, redes sociales y herramientas de medición según alcance.",
            "SEO básico en la estructura y el contenido de la tienda.",
            "Asesoría para adquirir dominio y hosting, y configuración posterior.",
        ],
        note:
            "No se presupone una plataforma, pasarela, herramienta administrativa o integración específica. Se revisan las opciones disponibles y se acuerdan antes del desarrollo.",
    },
    process: [
        {
            title: "Entendemos el negocio y la compra",
            description:
                "Conocemos tus productos, tus objetivos y cómo esperas que los clientes recorran la tienda y consulten o completen una compra.",
        },
        {
            title: "Proponemos la experiencia visual",
            description:
                "Diseñamos un prototipo con las secciones y el recorrido propuesto para presentar y explorar los productos.",
        },
        {
            title: "Revisas y apruebas el diseño",
            description:
                "Puedes solicitar cambios, agregar o quitar secciones antes de dar tu aprobación. No iniciamos el desarrollo sin aprobar la propuesta.",
        },
        {
            title: "Preparamos la información",
            description:
                "Con el diseño aprobado, solicitamos los textos y recursos visuales necesarios. Podemos ayudarte con la redacción cuando haga falta.",
        },
        {
            title: "Desarrollamos la tienda",
            description:
                "Implementamos la experiencia aprobada y las funcionalidades e integraciones definidas para el alcance del proyecto.",
        },
        {
            title: "Configuramos dominio y hosting",
            description:
                "Te asesoramos durante la compra y después configuramos el dominio y el hosting acordados para el proyecto.",
        },
        {
            title: "Probamos y entregamos",
            description:
                "Verificamos la visualización, los elementos desarrollados y la carga del sitio, y hacemos la evaluación técnica antes de entregar.",
        },
    ],
    materials: [
        "Logo, colores y tipografía de marca, si están disponibles.",
        "Información e imágenes de los productos que quieres ofrecer.",
        "Datos de contacto, redes sociales y objetivos del negocio.",
        "Información disponible sobre el proceso de compra que necesitas.",
    ],
    materialsNote:
        "No necesitas tener cada detalle resuelto antes de empezar. Te orientamos para definir la información y el alcance; también podemos ayudar con la redacción.",
    qualityIntro:
        "Optimizamos las imágenes para favorecer una carga eficiente. Antes de la entrega evaluamos la tienda con Google Lighthouse y PageSpeed Insights en SEO, accesibilidad, rendimiento y buenas prácticas.",
    faqs: [
        {
            question: "¿Qué es una tienda virtual?",
            answer:
                "Es un sitio web que presenta productos y puede ofrecer un recorrido para que los clientes gestionen compras por Internet, con funciones definidas según el proyecto.",
        },
        {
            question: "¿Cuál es la diferencia entre una tienda virtual y un catálogo digital?",
            answer:
                "El catálogo muestra productos y facilita consultas o pedidos. Una tienda virtual puede incluir carrito de compras y opciones de pago como parte del proceso de compra acordado.",
        },
        {
            question: "¿Cómo funciona el carrito de compras?",
            answer:
                "El carrito forma parte del flujo de compra que se defina para la tienda. Su funcionamiento y alcance se acuerdan durante la definición del proyecto.",
        },
        {
            question: "¿Qué opciones de pago pueden integrarse?",
            answer:
                "Las pasarelas se revisan de acuerdo con las necesidades del negocio y su disponibilidad. No se presupone una plataforma o proveedor; la integración se define y acuerda antes del desarrollo.",
        },
        {
            question: "¿Puedo personalizar el diseño de mi tienda?",
            answer:
                "Sí. Creamos una propuesta visual adaptada al proyecto. Puedes revisarla y solicitar cambios antes de aprobarla; el desarrollo empieza después de esa aprobación.",
        },
        {
            question: "¿Cómo se organizan los productos?",
            answer:
                "La tienda puede organizar productos en categorías y presentar la información acordada para ayudar a recorrer la oferta.",
        },
        {
            question: "¿La tienda se adapta a dispositivos móviles?",
            answer:
                "Sí. Desarrollamos la experiencia para celulares, tablets y computadores y verificamos la visualización antes de la entrega.",
        },
        {
            question: "¿infiCode ayuda con el dominio y el hosting?",
            answer:
                "Sí. Te asesoramos en su compra y posteriormente nos encargamos de la configuración acordada.",
        },
        {
            question: "¿Qué se evalúa antes de entregar la tienda?",
            answer:
                "Usamos Google Lighthouse y PageSpeed Insights para evaluar SEO, accesibilidad, rendimiento y buenas prácticas. Garantizamos una puntuación global mínima de 90/100 y procuramos que cada categoría también supere 90, sin que ese valor individual esté garantizado.",
        },
        {
            question: "¿La garantía incluye mantenimiento o cambios posteriores?",
            answer:
                "La garantía contempla visualización en distintos dispositivos, revisión de escritura, funcionamiento de los elementos desarrollados y carga correcta. No incluye secciones nuevas fuera del alcance aprobado; no se presupone un servicio de mantenimiento continuo.",
        },
    ],
    ctaTitle: "Conversemos sobre tu tienda virtual.",
    ctaText:
        "Cuéntanos qué productos quieres vender y qué experiencia de compra necesita tu negocio. Te orientamos para definir el alcance adecuado.",
};

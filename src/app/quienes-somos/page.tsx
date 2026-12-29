import Image from "next/image";

function Page() {
    const personal = [
        { nombre: "Abel Demoya", cargo: "CEO & Fundador", imagen: "/Abel-demoya.jpeg" },
        { nombre: "Abreu", cargo: "CIO & Gerente General De Finanzas", imagen: "/Abreu.jpeg" },
        { nombre: "Josue Demoya", cargo: "Gerente de Operaciones", imagen: "/Quienes_Somos.jpg" },
        { nombre: "TBD", cargo: "Asesora de Crédito", imagen: "/Quienes_Somos.jpg" },
    ];

    return (
        <section className="flex flex-col justify-center items-center flex-1 w-full mx-auto gap-8 px-4 md:px-8 pt-8 pb-4">

            {/* TITULO */}
            <h3 className="text-red-500 text-[2.5rem] md:text-[3rem] font-bold text-center">
                Quiénes Somos
            </h3>

            {/* INFORMACION */}
            <section
                className="w-full lg:w-[62%] max-w-[1300px] mx-auto
                bg-gradient-to-b from-[#FB2C36] to-[#ffffff]
                text-black
                rounded-[35px] sm:rounded-[40px] lg:rounded-[45px]
                px-8 py-6 sm:px-10 md:px-14 lg:px-16
                flex flex-col items-center gap-4
                font-bold
                text-[1.1rem] sm:text-[1.2rem] md:text-[1.25rem] lg:text-[1.3rem]
                leading-relaxed"
            >
                <p className="w-full mx-auto text-center">
                    En De Moya Group & Asociados somos una empresa dedicada a ofrecer soluciones financieras mediante préstamos adaptados a las necesidades de nuestros clientes. Nuestro propósito es facilitar el acceso al financiamiento, ayudando a las personas a alcanzar sus metas, impulsar sus negocios y afrontar sus compromisos económicos.
                </p>

                <p className="w-full mx-auto text-center">
                    Nos enfocamos en brindar un servicio confiable, con tasas de interés competitivas, requisitos flexibles y atención personalizada. Acompañamos a nuestros clientes durante todo el proceso, ofreciéndoles alternativas de financiamiento para la adquisición de viviendas, educación, emprendimientos, consolidación de deudas y otras necesidades personales.
                </p>

                <p className="w-full mx-auto text-center">
                    Trabajamos con responsabilidad, compromiso y transparencia, buscando ser un aliado financiero para el crecimiento y bienestar de nuestros clientes.
                </p>
            </section>

            {/* PERSONAL */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-[1300px] justify-items-center pt-[25px]">

                {personal.map((persona, index) => (
                    <div
                        key={index}
                        className="flex flex-col items-center gap-3 bg-white p-3 rounded-xl shadow-md w-full max-w-[230px]"
                    >

                        {/* IMAGEN */}
                        <div className="w-[170px] h-[170px] relative overflow-hidden rounded-full shadow-inner">
                            <Image
                                src={persona.imagen}
                                alt={persona.nombre}
                                width={800}
                                height={800}
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                            />
                        </div>

                        {/* NOMBRE Y CARGO */}
                        <div className="flex flex-col items-center text-center w-full">

                            <h4 className="text-[1.8rem] font-bold text-gray-800">
                                {persona.nombre}
                            </h4>

                            {/* SEPARADOR ROJO */}
                            <div className="w-[80%] border-b-2 border-solid border-red-500 my-2" />

                            <p className="text-[1.15rem] text-gray-600 font-bold">
                                {persona.cargo}
                            </p>

                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Page;
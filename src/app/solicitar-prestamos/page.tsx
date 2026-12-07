'use client';
import React, { useState, ChangeEvent, FormEvent } from "react";
import CheckBoxComponent from "@/components/CheckBoxComponent";
import ScaleIn from "@/components/ScaleIn";

// --- INTERFACES PARA TYPESCRIPT ---
interface Appointment {
    nombre: string; apellidos: string; apodo: string; email: string; telefono: string;
    celular: string; monto: string; vivienda: string; ciudad: string;
    estadoCivil: string; cedula: string; profesion: string; inicioVivienda: string;
    tipoPrestamo: string; negocioPropio: string; tiempoNegocio: string;
    dependientes: string; esposoTrabajo: string; telefonos: string; banco: string; cuenta: string;
    status: string;
}

interface FamilyReference {
    firstName: string; lastName: string; phoneNumber: number; field1: string; relationshipClient: string;
}

interface PersonalReference {
    firstName: string; lastName: string; phoneNumber: number; relationshipClient: string;
}

interface ComercyReference {
    company: string; contact: string; positionRef: string; phoneNumber: number;
}

interface FullRequestDTO {
    appointment: Appointment;
    familiares: FamilyReference[];
    personales: PersonalReference[];
    comerciales: ComercyReference[];
}

const referenceTabs = [
    { id: "familiares", label: "Familiares" },
    { id: "personales", label: "Referencias personales" },
    { id: "comerciales", label: "Referencias comerciales" },
] as const;

type ReferenceTab = (typeof referenceTabs)[number]["id"];

function Page() {
    const [activeTab, setActiveTab] = useState<ReferenceTab>("familiares");

    // --- ESTADO INICIAL ---
    const [formData, setFormData] = useState<FullRequestDTO>({
        appointment: {
            nombre: "", apellidos: "", apodo: "", email: "", telefono: "",
            celular: "", monto: "", vivienda: "casa-propia", ciudad: "",
            estadoCivil: "soltero", cedula: "", profesion: "", inicioVivienda: "",
            tipoPrestamo: "personal", negocioPropio: "no", tiempoNegocio: "",
            dependientes: "", esposoTrabajo: "", telefonos: "", banco: "", cuenta: "",
            status: "PENDIENTE"
        },
        familiares: Array.from({ length: 3 }, () => ({ firstName: "", lastName: "", phoneNumber: 0, field1: "", relationshipClient: "" })),
        personales: Array.from({ length: 3 }, () => ({ firstName: "", lastName: "", phoneNumber: 0, relationshipClient: "Amigo" })),
        comerciales: Array.from({ length: 3 }, () => ({ company: "", contact: "", positionRef: "", phoneNumber: 0 }))
    });

    const handleAppointmentChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { id, value } = e.target;
        const map: Record<string, keyof Appointment> = {
            'apellido': 'apellidos',
            'cell': 'celular',
            'Correo': 'email',
            'monto-solicitado': 'monto',
            'inicio-vivir': 'inicioVivienda',
            'profecion': 'profesion',
            'tiempo-negocio': 'tiempoNegocio',
            'dependiente': 'dependientes',
            'esposa-trabajo': 'esposoTrabajo',
            'numero-cuenta': 'cuenta'
        };

        const fieldName = (map[id] || id) as keyof Appointment;

        setFormData(prev => ({
            ...prev,
            appointment: { ...prev.appointment, [fieldName]: value }
        }));
    };

    const handleRefChange = (type: 'familiares' | 'personales' | 'comerciales', index: number, field: string, value: string) => {
        const newRefs = [...formData[type]] as (FamilyReference | PersonalReference | ComercyReference)[];
        const finalValue = field === 'phoneNumber' ? (parseInt(value) || 0) : value;
        
        newRefs[index] = { ...newRefs[index], [field]: finalValue };
        
        setFormData(prev => ({ ...prev, [type]: newRefs }));
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:8080/api/loa/appointments/full/create', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                alert("¡Solicitud enviada con éxito!");
            } else {
                const errorText = await response.text();
                alert("Error: " + errorText);
            }
        } catch (_err) {
            alert("Error de conexión con el servidor");
        }
    };

    // --- OPCIONES ---
    const estadoCivil = [{ label: "Casado", value: "casado" }, { label: "Soltero", value: "soltero" }];
    const vivienda = [{ label: "Propia", value: "casa-propia" }, { label: "Alquilada", value: "casa-alquilada" }];
    const propietarioNegocio = [{ label: "Si", value: "si" }, { label: "No", value: "no" }];

    return (
        <div className="flex flex-col items-center bg-gray-100 z-10 min-h-screen w-full py-10 px-4">
            <div className="flex flex-col items-center text-center mb-6">
                <h1 className="text-[2.2rem] md:text-[3.5rem] text-red-500 font-bold leading-tight">
                    Formulario Para Solicitud de Prestamos
                </h1>
                <p className="text-[1.2rem] md:text-[2rem] text-gray-700 mt-2">
                    Completa el formulario y nos pondremos en contacto
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                onInvalidCapture={(event) => {
                    const field = event.target as HTMLElement;
                    const panel = field.closest<HTMLElement>("[data-reference-tab]");
                    const tab = referenceTabs.find(({ id }) => id === panel?.dataset.referenceTab);

                    if (!tab || tab.id === activeTab) return;

                    event.preventDefault();
                    const firstInvalid = event.currentTarget.querySelector(
                        "input:invalid, select:invalid, textarea:invalid"
                    );
                    if (field !== firstInvalid) return;

                    setActiveTab(tab.id);
                    requestAnimationFrame(() => field.focus());
                }}
                className="flex flex-col space-y-6 w-full max-w-[1200px] text-[1.1rem] md:text-[1.4rem] border border-red-500 bg-white p-4 md:p-8 rounded-2xl shadow-lg">
                <ScaleIn>
                    
                    {/* SECCION 1 */}
                    <div className="flex flex-col lg:flex-row w-full justify-between items-start lg:items-end gap-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full lg:w-[75%]">
                            <div className="flex flex-col w-full">
                                <label htmlFor="nombre">Nombre*:</label>
                                <input required id="nombre" type="text" className="border rounded-lg px-3 py-2 w-full" value={formData.appointment.nombre} onChange={handleAppointmentChange}/>
                            </div>
                            <div className="flex flex-col w-full">
                                <label htmlFor="apellido">Apellidos*:</label>
                                <input required id="apellido" type="text" className="border rounded-lg px-3 py-2 w-full" value={formData.appointment.apellidos} onChange={handleAppointmentChange}/>
                            </div>
                            <div className="flex flex-col w-full">
                                <label htmlFor="apodo">Apodo:</label>
                                <input id="apodo" type="text" className="border rounded-lg px-3 py-2 w-full" value={formData.appointment.apodo} onChange={handleAppointmentChange}/>
                            </div>
                            <div className="flex flex-col w-full">
                                <label htmlFor="cedula">Cedula*:</label>
                                <input required id="cedula" type="text" className="border rounded-lg px-3 py-2 w-full" value={formData.appointment.cedula} onChange={handleAppointmentChange}/>
                            </div>
                        </div>
                        <div className="flex justify-start lg:justify-center gap-4 items-center w-full lg:w-[25%] mt-2 lg:mt-0">
                            <p className="font-medium">Estado Civil:</p>
                            <CheckBoxComponent options={estadoCivil} onChange={(val: string) => setFormData(p => ({...p, appointment: {...p.appointment, estadoCivil: val}}))}/>
                        </div>
                    </div>

                    {/* SECCION 2 */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 w-full mt-6">
                        <div className="flex flex-col w-full">
                            <label htmlFor="telefono">Telefono</label>
                            <input required id="telefono" type="text" className="border rounded-lg px-3 py-2 w-full" value={formData.appointment.telefono} onChange={handleAppointmentChange}/>
                        </div>
                        <div className="flex flex-col w-full">
                            <label htmlFor="cell">Celular</label>
                            <input required id="cell" type="text" className="border rounded-lg px-3 py-2 w-full" value={formData.appointment.celular} onChange={handleAppointmentChange}/>
                        </div>
                        <div className="flex flex-col w-full sm:col-span-2 lg:col-span-1">
                            <label htmlFor="Correo">E-Mail</label>
                            <input id="Correo" type="email" className="border rounded-lg px-3 py-2 w-full" value={formData.appointment.email} onChange={handleAppointmentChange}/>
                        </div>
                        <div className="flex flex-col w-full">
                            <label htmlFor="ciudad">Ciudad</label>
                            <input id="ciudad" type="text" className="border rounded-lg px-3 py-2 w-full" value={formData.appointment.ciudad} onChange={handleAppointmentChange}/>
                        </div>
                        <div className="flex flex-col w-full">
                            <label htmlFor="tipo-prestamo">Tipo de Prestamo*</label>
                            <select required id="tipo-prestamo" className="border rounded-lg px-3 py-2 w-full bg-white" value={formData.appointment.tipoPrestamo} onChange={handleAppointmentChange}>
                                <option value="personal">Personal</option>
                                <option value="negocios">Negocios</option>
                                <option value="vehiculo">Vehículo</option>
                            </select>
                        </div>
                    </div>

                    {/* SECCION 3 */}
                    <div className="flex flex-col lg:flex-row w-full justify-between items-start lg:items-end gap-4 mt-6">
                        <div className="flex flex-col w-full lg:w-[15%]">
                            <label htmlFor="monto-solicitado">Monto (DOP)*</label>
                            <input required type="number" id="monto-solicitado" className="border rounded-lg px-3 py-2 w-full" value={formData.appointment.monto} onChange={handleAppointmentChange}/>
                        </div>
                        <div className="flex justify-start lg:justify-center gap-4 items-center w-full lg:w-[25%]">
                            <p className="font-medium">Vivienda*</p>
                            <CheckBoxComponent options={vivienda} onChange={(val: string) => setFormData(p => ({...p, appointment: {...p.appointment, vivienda: val}}))}/>
                        </div>
                        <div className="flex flex-col w-full lg:w-[15%]">
                            <label htmlFor="inicio-vivir">Fecha de nacimiento*</label>
                            <input required type="date" id="inicio-vivir" className="border rounded-lg px-3 py-2 w-full" value={formData.appointment.inicioVivienda} onChange={handleAppointmentChange}/>
                        </div>
                        <div className="flex flex-col w-full lg:w-[15%]">
                            <label htmlFor="profecion">Profesión*</label>  
                            <input required type="text" id="profecion" className="border rounded-lg px-3 py-2 w-full" value={formData.appointment.profesion} onChange={handleAppointmentChange}/>
                        </div>
                        <div className="flex justify-start lg:justify-center gap-4 items-center w-full lg:w-[25%]">
                            <p className="font-medium">Negocio propio*</p>
                            <CheckBoxComponent options={propietarioNegocio} onChange={(val: string) => setFormData(p => ({...p, appointment: {...p.appointment, negocioPropio: val}}))}/>
                        </div>
                    </div>

                    {/* SECCION 4 */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 w-full mt-6 items-end">
                        <div className="flex flex-col w-full">
                            <label htmlFor="tiempo-negocio">Tiempo Negocio</label>
                            <input type="text" id="tiempo-negocio" className="border rounded-lg px-3 py-2 w-full" value={formData.appointment.tiempoNegocio} onChange={handleAppointmentChange}/>
                        </div>
                        <div className="flex flex-col w-full">
                            <label htmlFor="dependiente">Dependientes*</label>
                            <input required type="number" id="dependiente" className="border rounded-lg px-3 py-2 w-full" value={formData.appointment.dependientes} onChange={handleAppointmentChange}/>
                        </div>
                        <div className="flex flex-col w-full">
                            <label htmlFor="esposa-trabajo">Esposa o Trabajo*</label>
                            <input required type="text" id="esposa-trabajo" className="border rounded-lg px-3 py-2 w-full" value={formData.appointment.esposoTrabajo} onChange={handleAppointmentChange}/>
                        </div>
                        <div className="flex flex-col w-full">
                            <label htmlFor="telefonos">Teléfonos*</label>
                            <input required type="text" id="telefonos" className="border rounded-lg px-3 py-2 w-full" value={formData.appointment.telefonos} onChange={handleAppointmentChange}/>
                        </div>
                        <div className="flex flex-col w-full sm:col-span-2 lg:col-span-1">
                            <label>Cuenta Bancaria*</label>
                            <div className="flex gap-2 w-full">
                                <input required type="text" id="banco" placeholder="Banco" className="border rounded-lg px-2 py-2 w-[50%]" value={formData.appointment.banco} onChange={handleAppointmentChange}/>
                                <input required type="text" id="numero-cuenta" placeholder="Cuenta" className="border rounded-lg px-2 py-2 w-[50%]" value={formData.appointment.cuenta} onChange={handleAppointmentChange}/>
                            </div>
                        </div>
                    </div>

                    <section className="mt-8 border-t border-gray-200 pt-6">
                        <h2 className="mb-4 text-xl font-semibold text-gray-900">Referencias</h2>
                        <div role="group" aria-label="Tipo de referencia" className="flex flex-wrap gap-2">
                            {referenceTabs.map(({ id, label }) => (
                                <button
                                    key={id}
                                    type="button"
                                    aria-pressed={activeTab === id}
                                    onClick={() => setActiveTab(id)}
                                    className={"rounded-lg border px-4 py-2 font-medium " + (
                                        activeTab === id
                                            ? "border-[#DE3933] bg-[#DE3933] text-white"
                                            : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                                    )}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>

                        {/* REFERENCIAS FAMILIARES */}
                        <div
                            data-reference-tab="familiares"
                            className={(activeTab === "familiares" ? "flex flex-col " : "hidden ") + "w-full border-red-500 border my-6 p-4 rounded-xl"}
                        >
                            <label className="text-red-500 font-semibold self-center text-center mb-4">3 Familiares que no vivan con usted*</label>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
                                {formData.familiares.map((ref, i) => (
                                    <div key={i} className="flex flex-col gap-2 p-3 border rounded-lg bg-gray-50">
                                        <label className="font-medium text-[#FB2C36]">Familiar {i+1}*</label>
                                        <input required type="text" placeholder="Nombre" className="border rounded-lg px-3 py-2 w-full bg-white" value={ref.firstName} onChange={(e) => handleRefChange('familiares', i, 'firstName', e.target.value)}/>
                                        <input required type="text" placeholder="Apellido" className="border rounded-lg px-3 py-2 w-full bg-white" value={ref.lastName} onChange={(e) => handleRefChange('familiares', i, 'lastName', e.target.value)}/>
                                        <input required type="number" placeholder="Telefono" className="border rounded-lg px-3 py-2 w-full bg-white" value={ref.phoneNumber || ''} onChange={(e) => handleRefChange('familiares', i, 'phoneNumber', e.target.value)}/>
                                        <input required type="text" placeholder="Direccion" className="border rounded-lg px-3 py-2 w-full bg-white" value={ref.field1} onChange={(e) => handleRefChange('familiares', i, 'field1', e.target.value)}/>
                                        <input required type="text" placeholder="Parentesco" className="border rounded-lg px-3 py-2 w-full bg-white" value={ref.relationshipClient} onChange={(e) => handleRefChange('familiares', i, 'relationshipClient', e.target.value)}/>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* REFERENCIAS PERSONALES */}
                        <div
                            data-reference-tab="personales"
                            className={(activeTab === "personales" ? "flex flex-col " : "hidden ") + "w-full border-red-500 border my-6 p-4 rounded-xl"}
                        >
                            <label className="text-red-500 font-semibold self-center text-center mb-4">3 Referencias Personales*</label>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
                                {formData.personales.map((ref, i) => (
                                    <div key={i} className="flex flex-col gap-2 p-3 border rounded-lg bg-gray-50">
                                        <label className="font-medium text-gray-700">Referencia {i+1}*</label>
                                        <input required type="text" placeholder="Nombre" className="border rounded-lg px-3 py-2 w-full bg-white" value={ref.firstName} onChange={(e) => handleRefChange('personales', i, 'firstName', e.target.value)}/>
                                        <input required type="text" placeholder="Apellido" className="border rounded-lg px-3 py-2 w-full bg-white" value={ref.lastName} onChange={(e) => handleRefChange('personales', i, 'lastName', e.target.value)}/>
                                        <input required type="number" placeholder="Telefono" className="border rounded-lg px-3 py-2 w-full bg-white" value={ref.phoneNumber || ''} onChange={(e) => handleRefChange('personales', i, 'phoneNumber', e.target.value)}/>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* REFERENCIAS COMERCIALES */}
                        <div
                            data-reference-tab="comerciales"
                            className={(activeTab === "comerciales" ? "flex flex-col " : "hidden ") + "w-full border-red-500 border my-6 p-4 rounded-xl"}
                        >
                            <label className="text-red-500 font-semibold self-center text-center mb-4">3 Referencias Comerciales*</label>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
                                {formData.comerciales.map((ref, i) => (
                                    <div key={i} className="flex flex-col gap-2 p-3 border rounded-lg bg-gray-50">
                                        <label className="font-medium text-gray-700">Referencia {i+1}*</label>
                                        <input required type="text" placeholder="Empresa" className="border rounded-lg px-3 py-2 w-full bg-white" value={ref.company} onChange={(e) => handleRefChange('comerciales', i, 'company', e.target.value)}/>
                                        <input required type="text" placeholder="Contacto" className="border rounded-lg px-3 py-2 w-full bg-white" value={ref.contact} onChange={(e) => handleRefChange('comerciales', i, 'contact', e.target.value)}/>
                                        <input required type="text" placeholder="Cargo" className="border rounded-lg px-3 py-2 w-full bg-white" value={ref.positionRef} onChange={(e) => handleRefChange('comerciales', i, 'positionRef', e.target.value)}/>
                                        <input required type="number" placeholder="Telefono" className="border rounded-lg px-3 py-2 w-full bg-white" value={ref.phoneNumber || ''} onChange={(e) => handleRefChange('comerciales', i, 'phoneNumber', e.target.value)}/>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    <div className="flex justify-center items-center w-full mt-8">
                        <button type="submit" className="bg-[#DE3933] text-white px-8 py-3 rounded-xl hover:bg-[#c32a2a] transition-colors duration-300 text-[1.4rem] font-medium shadow-md cursor-pointer">
                            Enviar Solicitud
                        </button>
                    </div>
                </ScaleIn>
            </form>
        </div>
    );
}

export default Page;

import React, { useState, useEffect, useRef } from 'react';
import { Calendar, Clock, User, LogOut, ChevronLeft, MapPin, Activity, CheckCircle, Filter, X, AlertCircle, Ban, FileText, Info, Plus, MessageCircle, Send, Users } from 'lucide-react';

// --- COMPONENTES UI ---

const Button = ({ children, onClick, variant = 'primary', className = '', disabled = false }) => {
  const baseStyle = "w-full py-3 rounded-xl font-semibold transition-all duration-200 transform active:scale-95 flex items-center justify-center gap-2 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none";
  const styles = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-blue-200",
    secondary: "bg-white text-blue-600 border border-blue-100 hover:bg-blue-50",
    danger: "bg-red-50 text-red-600 hover:bg-red-100 border border-red-100",
    ghost: "text-gray-500 hover:bg-gray-100",
    outline: "border-2 border-gray-200 text-gray-600 hover:border-blue-500 hover:text-blue-600",
    success: "bg-green-600 text-white hover:bg-green-700 shadow-green-200"
  };
  return (
    <button onClick={onClick} disabled={disabled} className={`${baseStyle} ${styles[variant]} ${className}`}>
      {children}
    </button>
  );
};

const Input = ({ label, type = "text", value, onChange, placeholder }) => (
  <div className="mb-4">
    <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">{label}</label>
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all bg-gray-50 focus:bg-white"
    />
  </div>
);

const Card = ({ children, className = '' }) => (
  <div className={`bg-white p-5 rounded-2xl shadow-sm border border-gray-100 ${className}`}>
    {children}
  </div>
);

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-2xl transform transition-all scale-100 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4 sticky top-0 bg-white z-10">
            <h3 className="text-lg font-bold text-gray-800">{title}</h3>
            <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full text-gray-500">
                <X size={20} />
            </button>
        </div>
        {children}
      </div>
    </div>
  );
};

// --- DATOS ---

const EQUIPO_DESARROLLO = [
    "Juan Camilo Garay Gándara",
    "Kennent David Vergara Arroyo",
    "Jesús David Diaz Diaz",
    "Jorge Andrés Bitar Vergara",
    "Juan Sebastián Arrieta Pineda"
];

const ESPECIALIDADES = ["Medicina General", "Pediatría", "Cardiología", "Odontología", "Dermatología"];

const INSTRUCCIONES_MEDICAS = {
    "Medicina General": ["Llegar 15 min antes.", "Traer documento físico.", "Traer exámenes previos."],
    "Pediatría": ["Carnet de vacunación.", "Informar si hay fiebre.", "Ropa cómoda."],
    "Cardiología": ["No cafeína 24h antes.", "Lista de medicamentos.", "Ropa holgada."],
    "Odontología": ["Cepillado previo.", "Comer ligero antes.", "Informar anticoagulantes."],
    "Dermatología": ["Sin cremas/maquillaje.", "Fotos de evolución.", "Ropa accesible."]
};

const DOCTORES = [
  { id: 1, nombre: "Dr. Juan Pérez", especialidad: "Medicina General", hospital: "Hospital San Francisco", diasAtencion: [1, 3, 5], horarios: ["08:00", "08:30", "09:00", "10:00", "14:00", "14:30"] },
  { id: 2, nombre: "Dra. Maria Gomez", especialidad: "Pediatría", hospital: "Clínica Salud Total", diasAtencion: [2, 4], horarios: ["09:00", "09:30", "10:00", "11:00", "16:00"] },
  { id: 3, nombre: "Dr. Carlos Ruiz", especialidad: "Cardiología", hospital: "Hospital Universitario", diasAtencion: [1, 2, 3, 4, 5], horarios: ["07:00", "10:00", "11:00", "15:00"] },
  { id: 4, nombre: "Dra. Ana Torres", especialidad: "Odontología", hospital: "Clínica Sonrisas", diasAtencion: [1, 5], horarios: ["08:00", "14:00", "15:00", "16:00"] },
  { id: 5, nombre: "Dr. Luis Meza", especialidad: "Dermatología", hospital: "Centro de Piel", diasAtencion: [3, 5], horarios: ["13:00", "13:30", "14:00", "14:30"] },
];

const DIAS_SEMANA = [{ id: 1, label: 'L' }, { id: 2, label: 'M' }, { id: 3, label: 'M' }, { id: 4, label: 'J' }, { id: 5, label: 'V' }, { id: 6, label: 'S' }];

const CHATS_INICIALES = [{ id: 'support', name: 'Soporte Técnico', role: 'Admin', avatar: 'S', online: true, messages: [{ id: 1, text: "Bienvenido a SaludApp. ¿En qué podemos ayudarte?", sender: 'other', time: '10:00' }] }];

// --- PANTALLAS ---

const AuthScreen = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showTeam, setShowTeam] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) onLogin({ email, name: "Kennent Vergara" });
    else alert("Por favor ingrese credenciales válidas");
  };

  return (
    <div className="min-h-screen bg-blue-50 flex flex-col justify-center p-6">
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-blue-600 rounded-3xl mx-auto flex items-center justify-center shadow-lg shadow-blue-200 mb-4 transform rotate-3">
          <Activity size={40} className="text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gray-800 tracking-tight">SaludApp</h1>
        <p className="text-gray-500 mt-2">Gestión inteligente de citas</p>
      </div>
      <Card>
        <h2 className="text-xl font-bold text-gray-800 mb-6 text-center">{isLogin ? "Iniciar Sesión" : "Crear Cuenta"}</h2>
        <form onSubmit={handleSubmit}>
          <Input label="Correo Institucional" placeholder="usuario@unad.edu.co" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Input label="Contraseña" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
          <Button type="submit" className="mt-4">{isLogin ? "Entrar" : "Registrarse"}</Button>
        </form>
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">{isLogin ? "¿No tienes cuenta?" : "¿Ya tienes cuenta?"} <button onClick={() => setIsLogin(!isLogin)} className="text-blue-600 font-bold ml-2 hover:underline">{isLogin ? "Regístrate" : "Ingresa"}</button></p>
        </div>
      </Card>
      <div className="mt-8 text-center">
        <button onClick={() => setShowTeam(true)} className="text-xs text-blue-600 font-bold flex items-center justify-center gap-1 mx-auto hover:underline opacity-80"><Users size={14} /> Equipo de Desarrollo</button>
        <p className="text-[10px] text-gray-400 mt-1">Prototipo TRL5 - Grupo 7</p>
      </div>
      <Modal isOpen={showTeam} onClose={() => setShowTeam(false)} title="Equipo de Desarrollo">
        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
            <p className="text-xs text-blue-500 font-bold mb-3 uppercase tracking-wider text-center">Ingeniería de Sistemas - UNAD</p>
            <ul className="space-y-3">
                {EQUIPO_DESARROLLO.map((member, index) => (
                    <li key={index} className="flex items-center gap-3 text-sm text-gray-700">
                        <div className="w-8 h-8 rounded-full bg-white text-blue-600 flex items-center justify-center font-bold text-xs shadow-sm border border-blue-100">{member.charAt(0)}</div>{member}
                    </li>
                ))}
            </ul>
        </div>
        <Button variant="ghost" className="mt-4" onClick={() => setShowTeam(false)}>Cerrar</Button>
      </Modal>
    </div>
  );
};

const BookingScreen = ({ onBack, onBook, existingAppointments }) => {
  const [step, setStep] = useState(1);
  const [selectedSpecialty, setSelectedSpecialty] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  const filteredDoctors = DOCTORES.filter(d => d.especialidad === selectedSpecialty);
  const isDateAvailable = (dateString) => {
    if (!selectedDoctor || !dateString) return false;
    return selectedDoctor.diasAtencion.includes(new Date(dateString + 'T00:00:00').getDay());
  };
  const isTimeSlotTaken = (time) => existingAppointments.some(appt => appt.doctor === selectedDoctor.nombre && appt.date === selectedDate && appt.time === time);

  const handleBook = () => {
    if (isTimeSlotTaken(selectedTime)) { alert("Horario ocupado."); return; }
    onBook({ id: Date.now(), doctor: selectedDoctor.nombre, specialty: selectedDoctor.especialidad, place: selectedDoctor.hospital, date: selectedDate, time: selectedTime, status: 'Confirmada', instructions: INSTRUCCIONES_MEDICAS[selectedDoctor.especialidad] || [] });
    setStep(4);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 flex flex-col">
      {step < 4 && (
        <div className="bg-blue-600 p-6 pt-12 rounded-b-3xl shadow-md text-white sticky top-0 z-20">
            <div className="flex items-center gap-3"><button onClick={step === 1 ? onBack : () => setStep(step - 1)} className="p-2 bg-blue-500 rounded-full hover:bg-blue-400 transition"><ChevronLeft size={20} /></button><div><h2 className="text-xl font-bold">Nueva Cita</h2><p className="text-xs text-blue-200">Paso {step} de 3</p></div></div>
            <div className="mt-4 h-1 bg-blue-800 rounded-full overflow-hidden"><div className="h-full bg-white transition-all duration-500" style={{ width: `${(step / 3) * 100}%` }}></div></div>
        </div>
      )}
      <div className="p-6 space-y-6 flex-1 overflow-y-auto">
        {step === 1 && (
          <div className="animate-fade-in">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2"><Filter size={20} className="text-blue-600" /> ¿Qué especialidad buscas?</h3>
            <div className="grid grid-cols-1 gap-3">{ESPECIALIDADES.map((esp) => (
                <button key={esp} onClick={() => { setSelectedSpecialty(esp); setStep(2); }} className="p-4 bg-white rounded-xl shadow-sm border border-gray-100 text-left hover:border-blue-500 hover:bg-blue-50 transition flex justify-between items-center group"><span className="font-semibold text-gray-700 group-hover:text-blue-700">{esp}</span><ChevronLeft size={18} className="text-gray-300 rotate-180 group-hover:text-blue-500" /></button>
            ))}</div>
          </div>
        )}
        {step === 2 && (
          <div className="animate-fade-in">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2"><User size={20} className="text-blue-600" /> Doctores Disponibles</h3>
            <div className="space-y-4">{filteredDoctors.length > 0 ? filteredDoctors.map(doc => (
                <div key={doc.id} onClick={() => { setSelectedDoctor(doc); setStep(3); }} className="p-4 bg-white rounded-xl shadow-sm border-2 border-transparent hover:border-blue-500 cursor-pointer transition group">
                  <div className="flex items-center gap-4"><div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-lg group-hover:bg-blue-600 group-hover:text-white transition">{doc.nombre.charAt(4)}</div><div><h4 className="font-bold text-gray-800">{doc.nombre}</h4><p className="text-xs text-gray-500 flex items-center gap-1"><MapPin size={12} /> {doc.hospital}</p></div></div>
                </div>
            )) : <div className="text-center py-10 text-gray-400">No hay doctores disponibles.</div>}</div>
          </div>
        )}
        {step === 3 && selectedDoctor && (
          <div className="animate-fade-in space-y-6">
            <div className="bg-blue-50 p-4 rounded-xl flex items-center gap-4 border border-blue-100"><div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">{selectedDoctor.nombre.charAt(4)}</div><div><p className="text-xs text-blue-600 font-bold uppercase">Doctor Seleccionado</p><p className="font-bold text-gray-800">{selectedDoctor.nombre}</p></div></div>
            <div><label className="block text-sm font-bold text-gray-700 mb-3">Días de Atención</label><div className="flex justify-between bg-white p-3 rounded-xl border border-gray-100 shadow-sm">{DIAS_SEMANA.map((dia) => (<div key={dia.id} className="flex flex-col items-center gap-1"><div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${selectedDoctor.diasAtencion.includes(dia.id) ? 'bg-blue-100 text-blue-700 border border-blue-200' : 'bg-gray-50 text-gray-300'}`}>{dia.label}</div></div>))}</div></div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2"><Calendar size={18} className="text-blue-600" /> Selecciona una Fecha</label>
              <input type="date" className="w-full p-4 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-blue-500 outline-none" onChange={(e) => {setSelectedDate(e.target.value); setSelectedTime("");}} min={new Date().toISOString().split('T')[0]} />
              {selectedDate && !isDateAvailable(selectedDate) && <div className="mt-3 p-3 bg-red-50 rounded-lg flex items-center gap-3 border border-red-100"><AlertCircle className="text-red-500" size={20} /><p className="text-red-600 text-xs font-bold">Doctor no atiende este día.</p></div>}
              {selectedDate && isDateAvailable(selectedDate) && <div className="mt-3 p-3 bg-green-50 rounded-lg flex items-center gap-3 border border-green-100"><CheckCircle className="text-green-600" size={20} /><p className="text-green-700 text-xs font-bold">Día disponible.</p></div>}
            </div>
            {selectedDate && isDateAvailable(selectedDate) && (
              <div className="animate-fade-in-up"><label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2"><Clock size={18} className="text-blue-600" /> Horarios Disponibles</label><div className="grid grid-cols-3 gap-3">{selectedDoctor.horarios.map(hora => { const isTaken = isTimeSlotTaken(hora); return <button key={hora} onClick={() => !isTaken && setSelectedTime(hora)} disabled={isTaken} className={`py-2 px-3 rounded-lg text-sm font-medium transition-all relative ${isTaken ? 'bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed line-through' : selectedTime === hora ? 'bg-blue-600 text-white shadow-md transform scale-105' : 'bg-white border border-gray-200 text-gray-600 hover:border-blue-400'}`}>{hora}</button>; })}</div></div>
            )}
            <div className="pt-4"><Button onClick={handleBook} disabled={!selectedDate || !selectedTime || !isDateAvailable(selectedDate)} className="shadow-lg shadow-blue-200">Confirmar Cita</Button></div>
          </div>
        )}
        {step === 4 && (
            <div className="animate-fade-in flex flex-col items-center pt-10 text-center">
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6 animate-bounce"><CheckCircle className="text-green-600" size={50} /></div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">¡Cita Confirmada!</h2>
                <Card className="w-full text-left mb-6 bg-blue-50 border-blue-200"><h3 className="font-bold text-blue-800 flex items-center gap-2 mb-4"><Info size={20} /> Recomendaciones</h3><ul className="space-y-3">{INSTRUCCIONES_MEDICAS[selectedDoctor.especialidad]?.map((inst, i) => <li key={i} className="flex gap-3 text-sm text-gray-700"><span className="text-blue-500 font-bold">•</span>{inst}</li>)}</ul></Card>
                <Button variant="success" onClick={onBack}>Entendido, ir al Inicio</Button>
            </div>
        )}
      </div>
    </div>
  );
};

const MessagesScreen = ({ onBack, chats, onSendMessage }) => {
    const [activeChat, setActiveChat] = useState(null);
    const [inputText, setInputText] = useState("");
    const messagesEndRef = useRef(null);

    useEffect(() => { if (activeChat) messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [activeChat, chats]);

    const handleSend = () => {
        if (!inputText.trim()) return;
        onSendMessage(activeChat.id, inputText);
        setInputText("");
    };

    if (activeChat) {
        const chatData = chats.find(c => c.id === activeChat.id);
        return (
            <div className="flex flex-col h-screen bg-gray-50">
                <div className="bg-white p-4 shadow-sm flex items-center gap-3 sticky top-0 z-10">
                    <button onClick={() => setActiveChat(null)} className="p-2 hover:bg-gray-100 rounded-full"><ChevronLeft size={24} className="text-gray-600" /></button>
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold">{chatData.avatar}</div>
                    <div className="flex-1"><h3 className="font-bold text-gray-800">{chatData.name}</h3><p className="text-xs text-green-600 flex items-center gap-1"><span className="w-2 h-2 bg-green-500 rounded-full"></span> En línea</p></div>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {chatData.messages.map((msg) => (
                        <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[80%] p-3 rounded-2xl ${msg.sender === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-white border border-gray-200 text-gray-700 rounded-tl-none shadow-sm'}`}><p className="text-sm">{msg.text}</p><p className={`text-[10px] mt-1 text-right ${msg.sender === 'user' ? 'text-blue-200' : 'text-gray-400'}`}>{msg.time}</p></div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>
                <div className="p-4 bg-white border-t border-gray-100 flex gap-2"><input type="text" value={inputText} onChange={(e) => setInputText(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSend()} placeholder="Escribe un mensaje..." className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-4 py-2 outline-none focus:border-blue-500 transition" /><button onClick={handleSend} className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 shadow-md transform active:scale-95"><Send size={18} /></button></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="bg-blue-600 p-6 pt-12 pb-8 rounded-b-3xl shadow-md text-white sticky top-0 z-10">
                <div className="flex items-center gap-3"><button onClick={onBack} className="p-2 bg-blue-500 rounded-full hover:bg-blue-400"><ChevronLeft size={20} /></button><h2 className="text-xl font-bold">Mensajes</h2></div>
            </div>
            <div className="p-4 space-y-3 -mt-4">
                {chats.map(chat => (
                    <div key={chat.id} onClick={() => setActiveChat(chat)} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:bg-gray-50 transition cursor-pointer">
                        <div className="relative"><div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-lg">{chat.avatar}</div>{chat.online && <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>}</div>
                        <div className="flex-1"><div className="flex justify-between items-center mb-1"><h3 className="font-bold text-gray-800">{chat.name}</h3><span className="text-xs text-gray-400">{chat.messages[chat.messages.length-1].time}</span></div><p className="text-sm text-gray-500 truncate">{chat.messages[chat.messages.length-1].sender === 'user' ? 'Tú: ' : ''}{chat.messages[chat.messages.length-1].text}</p></div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const HomeScreen = ({ user, appointments, onNewAppointment, onCancelClick, onLogout, onOpenMessages }) => {
  const [infoModalOpen, setInfoModalOpen] = useState(false);
  const [selectedAppointmentInfo, setSelectedAppointmentInfo] = useState(null);
  const openInfo = (apt) => { setSelectedAppointmentInfo(apt); setInfoModalOpen(true); };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <div className="bg-blue-600 p-6 pt-12 pb-12 rounded-b-[2.5rem] shadow-lg text-white">
        <div className="flex justify-between items-start mb-6"><div><p className="text-blue-100 text-sm">Bienvenido,</p><h1 className="text-2xl font-bold">{user.name}</h1></div><div className="flex gap-2"><button onClick={onOpenMessages} className="p-2 bg-blue-500 rounded-full hover:bg-blue-400 text-white relative"><MessageCircle size={18} /><span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-blue-500"></span></button><button onClick={onLogout} className="p-2 bg-blue-500 rounded-full hover:bg-blue-400 text-white/80"><LogOut size={18} /></button></div></div>
        <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 flex justify-between items-center"><div><p className="text-xs text-blue-100">Próxima Cita</p><p className="font-bold text-lg">{appointments.length > 0 ? appointments[appointments.length - 1].date : "Sin pendientes"}</p></div><div className="w-10 h-10 bg-white text-blue-600 rounded-full flex items-center justify-center font-bold shadow-sm">{appointments.length}</div></div>
      </div>
      <div className="p-6 -mt-8">
        <div className="flex justify-between items-center mb-4 px-1"><h2 className="text-lg font-bold text-gray-800">Mis Citas</h2><span className="text-xs font-semibold bg-blue-100 text-blue-700 px-2 py-1 rounded-md">{appointments.length} Activas</span></div>
        <div className="space-y-4">
          {appointments.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border-2 border-dashed border-gray-200"><div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-3"><Calendar className="text-gray-300" /></div><p className="text-gray-500 font-medium">No tienes citas programadas</p><Button variant="outline" className="mt-4 w-auto px-6 py-2 text-sm" onClick={onNewAppointment}>Agendar Ahora</Button></div>
          ) : (
            appointments.map((apt) => (
              <Card key={apt.id} className="relative overflow-hidden group border-l-4 border-l-blue-500">
                <div className="flex justify-between items-start"><div><span className="inline-block px-2 py-0.5 bg-blue-100 text-blue-700 text-[10px] font-bold rounded mb-2 uppercase tracking-wider">{apt.specialty}</span><h3 className="font-bold text-gray-800">{apt.doctor}</h3><div className="flex items-center text-xs text-gray-500 mt-1 gap-1"><MapPin size={12} /> {apt.place}</div></div><div className="text-right"><div className="text-2xl font-bold text-gray-800">{apt.time}</div><p className="text-xs text-gray-400 font-medium">{apt.date}</p></div></div>
                <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between items-center"><button onClick={() => openInfo(apt)} className="text-xs text-blue-600 font-bold hover:underline flex items-center gap-1"><Info size={14} /> Ver Indicaciones</button><button onClick={() => onCancelClick(apt)} className="text-xs text-red-500 font-medium hover:text-red-700 px-3 py-1 rounded hover:bg-red-50 transition flex items-center gap-1"><LogOut size={12} /> Cancelar</button></div>
              </Card>
            ))
          )}
        </div>
      </div>
      <div className="fixed bottom-6 right-6 z-10"><button onClick={onNewAppointment} className="w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg shadow-blue-300 flex items-center justify-center hover:bg-blue-700 hover:scale-105 transition transform active:scale-90"><Plus size={28} /></button></div>
      <Modal isOpen={infoModalOpen} onClose={() => setInfoModalOpen(false)} title="Indicaciones Médicas">
        <div className="space-y-4"><div className="bg-blue-50 p-3 rounded-lg border border-blue-100"><p className="text-xs text-gray-500 uppercase font-bold">Doctor</p><p className="text-sm font-bold text-gray-800">{selectedAppointmentInfo?.doctor}</p><p className="text-xs text-blue-600">{selectedAppointmentInfo?.specialty}</p></div><div><h4 className="font-bold text-gray-700 mb-2 flex items-center gap-2"><FileText size={16} /> Preparación</h4><ul className="space-y-2">{selectedAppointmentInfo?.instructions?.map((inst, i) => <li key={i} className="text-sm text-gray-600 flex gap-2"><span className="text-blue-500">•</span> {inst}</li>)}</ul></div><Button variant="secondary" onClick={() => setInfoModalOpen(false)}>Cerrar</Button></div>
      </Modal>
    </div>
  );
};

export default function App() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState('auth');
  const [appointments, setAppointments] = useState([]);
  const [chats, setChats] = useState(CHATS_INICIALES);
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [appointmentToCancel, setAppointmentToCancel] = useState(null);

  const navigateTo = (screen) => setView(screen);
  const handleLogin = (userData) => { setUser(userData); navigateTo('home'); };
  const handleLogout = () => { setUser(null); navigateTo('auth'); };
  const handleBookAppointment = (newApt) => {
      setAppointments([...appointments, newApt]);
      const doctorId = `doc-${newApt.doctor.replace(/\s+/g, '-').toLowerCase()}`;
      if (!chats.find(c => c.id === doctorId)) {
          const newChat = { id: doctorId, name: newApt.doctor, role: 'Doctor', avatar: newApt.doctor.charAt(4), online: true, messages: [{ id: 1, text: `Hola, soy el ${newApt.doctor}. Te espero el ${newApt.date} a las ${newApt.time}.`, sender: 'other', time: 'Sistema' }] };
          setChats(prev => [newChat, ...prev]);
      }
  };
  const handleFinishBooking = () => navigateTo('home');
  const initiateCancel = (apt) => { setAppointmentToCancel(apt); setCancelModalOpen(true); };
  const confirmCancel = () => { if (appointmentToCancel) { setAppointments(appointments.filter(a => a.id !== appointmentToCancel.id)); setCancelModalOpen(false); setAppointmentToCancel(null); } };
  const handleSendMessage = (chatId, text) => {
      const newMessage = { id: Date.now(), text, sender: 'user', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
      setChats(prev => prev.map(c => c.id === chatId ? { ...c, messages: [...c.messages, newMessage] } : c));
      setTimeout(() => {
          const reply = { id: Date.now() + 1, text: "Gracias por tu mensaje. Te responderé en breve.", sender: 'other', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
          setChats(prev => prev.map(c => c.id === chatId ? { ...c, messages: [...c.messages, reply] } : c));
      }, 3000);
  };

  return (
    <div className="font-sans text-gray-900 bg-gray-100 min-h-screen flex justify-center">
      <div className="w-full max-w-md bg-white min-h-screen shadow-2xl relative overflow-hidden flex flex-col">
        {view === 'auth' && <AuthScreen onLogin={handleLogin} />}
        {view === 'home' && user && <HomeScreen user={user} appointments={appointments} onNewAppointment={() => navigateTo('booking')} onCancelClick={initiateCancel} onLogout={handleLogout} onOpenMessages={() => navigateTo('messages')} />}
        {view === 'booking' && <BookingScreen onBack={handleFinishBooking} onBook={handleBookAppointment} existingAppointments={appointments} />}
        {view === 'messages' && <MessagesScreen onBack={() => navigateTo('home')} chats={chats} onSendMessage={handleSendMessage} />}
        <Modal isOpen={cancelModalOpen} onClose={() => setCancelModalOpen(false)} title="Cancelar Cita">
            <div className="text-center">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3"><AlertCircle className="text-red-500" size={24} /></div>
                <p className="text-gray-600 mb-6 text-sm">¿Estás seguro de que deseas cancelar tu cita con <span className="font-bold block mt-1">{appointmentToCancel?.doctor}?</span></p>
                <div className="flex gap-3"><Button variant="ghost" onClick={() => setCancelModalOpen(false)}>Volver</Button><Button variant="danger" onClick={confirmCancel}>Sí, Cancelar</Button></div>
            </div>
        </Modal>
      </div>
    </div>
  );
}
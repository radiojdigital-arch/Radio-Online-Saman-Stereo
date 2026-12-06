import { CheckCircle2, MapPin, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { IMAGES, NewsArticle } from '../data/radioData';

export type ModalType =
  | null
  | { kind: 'article'; article: NewsArticle }
  | { kind: 'region' }
  | { kind: 'participation'; mode: 'saludo' | 'cancion' }
  | { kind: 'advertise' }
  | { kind: 'contact' }
  | { kind: 'privacy' }
  | { kind: 'streamConfig' };

interface ModalsProps {
  modal: ModalType;
  onClose: () => void;
  onSubmitCommunityMessage: (payload: {
    type: 'saludo' | 'cancion';
    name: string;
    location: string;
    content: string;
    artist?: string;
  }) => void;
  streamUrl: string;
  customShowTitle: string;
  onSaveStreamConfig: (url: string, showTitle: string) => void;
}

export function Modals({
  modal,
  onClose,
  onSubmitCommunityMessage,
  streamUrl,
  customShowTitle,
  onSaveStreamConfig
}: ModalsProps) {
  const [name, setName] = useState('');
  const [location, setLocation] = useState('Samaná, Caldas');
  const [artist, setArtist] = useState('');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const [draftUrl, setDraftUrl] = useState(streamUrl);
  const [draftShowTitle, setDraftShowTitle] = useState(customShowTitle);

  useEffect(() => {
    if (modal?.kind === 'streamConfig') {
      setDraftUrl(streamUrl);
      setDraftShowTitle(customShowTitle);
      setFormError('');
    }
  }, [modal, streamUrl, customShowTitle]);

  if (!modal) return null;

  const resetAndClose = () => {
    setFormError('');
    setSubmitted(false);
    setName('');
    setArtist('');
    setMessage('');
    setEmail('');
    onClose();
  };

  const handleCommunitySubmit = (
    e: FormEvent,
    mode: 'saludo' | 'cancion'
  ) => {
    e.preventDefault();
    if (!name.trim() || !location.trim() || !message.trim()) {
      setFormError('Por favor completa tu nombre, ubicación y mensaje.');
      return;
    }
    if (mode === 'cancion' && !artist.trim()) {
      setFormError('Indícanos el nombre de la canción o el artista.');
      return;
    }
    setFormError('');
    onSubmitCommunityMessage({
      type: mode,
      name: name.trim(),
      location: location.trim(),
      content: message.trim(),
      artist: mode === 'cancion' ? artist.trim() : undefined
    });
    setSubmitted(true);
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!name.trim() || !emailPattern.test(email.trim()) || !message.trim()) {
      setFormError('Ingresa tu nombre, un correo válido y tu mensaje.');
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  const handleStreamSave = (e: FormEvent) => {
    e.preventDefault();
    if (
      draftUrl.trim() &&
      !/^https?:\/\//i.test(draftUrl.trim())
    ) {
      setFormError('La URL del stream debe iniciar con https:// o http://.');
      return;
    }
    setFormError('');
    onSaveStreamConfig(draftUrl.trim(), draftShowTitle.trim());
    resetAndClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#041C14]/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      onClick={resetAndClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white dark:bg-[#0B221A] rounded-2xl border border-[#DCE5E0] dark:border-[#204537] shadow-xl text-[#111D18] dark:text-[#F3F8F5]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Cerrar ventana"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 dark:bg-[#123327] border border-[#E5E7E3] dark:border-[#244B3C] hover:bg-[#EFF3F0] dark:hover:bg-[#1A4435] flex items-center justify-center text-[#111D18] dark:text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* 1. Article Reader Modal */}
        {modal.kind === 'article' && (
          <div>
            <div className="h-64 sm:h-72 w-full overflow-hidden bg-[#0B2E22]">
              <img
                src={modal.article.image}
                alt={modal.article.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#576760] dark:text-[#96AEA3]">
                <span className="font-semibold uppercase tracking-[0.12em] text-[#16654E] dark:text-[#4CD4A8]">
                  {modal.article.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{modal.article.date}</span>
                <span aria-hidden="true">·</span>
                <span>{modal.article.readTime}</span>
              </div>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#111D18] dark:text-[#F3F8F5] leading-tight">
                {modal.article.title}
              </h2>
              <p className="mt-2 text-xs font-medium text-[#576760] dark:text-[#96AEA3]">
                Por {modal.article.author}
              </p>
              <div className="mt-6 space-y-4 text-base text-[#303E38] dark:text-[#C5D7CE] leading-relaxed">
                {modal.article.body.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 2. Regional Guide Modal */}
        {modal.kind === 'region' && (
          <div>
            <div className="h-60 w-full overflow-hidden bg-[#0B2E22]">
              <img
                src={IMAGES.turismoLaguna}
                alt="Laguna de San Diego y montañas de Samaná, Caldas"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#16654E] dark:text-[#4CD4A8]">
                Guía territorial
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#111D18] dark:text-[#F3F8F5]">
                Samaná y el Oriente de Caldas
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#4D5E56] dark:text-[#AFC3B9] leading-relaxed">
                Ubicado en las estribaciones de la Cordillera Central, Samaná es
                tierra de agua abundante, selvas de niebla y comunidades rurales
                que conservan viva la tradición caldense.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#FAFAF8] dark:bg-[#0F2C22] border border-[#E5E7E3] dark:border-[#1E4436]">
                  <p className="font-display font-bold text-sm text-[#111D18] dark:text-[#F3F8F5]">
                    Laguna de San Diego
                  </p>
                  <p className="mt-1 text-xs text-[#4D5E56] dark:text-[#A8BEB3] leading-relaxed">
                    Cráter volcánico natural rodeado de senderos ecológicos,
                    aguas termales cercanas y avistamiento de aves.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#FAFAF8] dark:bg-[#0F2C22] border border-[#E5E7E3] dark:border-[#1E4436]">
                  <p className="font-display font-bold text-sm text-[#111D18] dark:text-[#F3F8F5]">
                    Selva de Florencia
                  </p>
                  <p className="mt-1 text-xs text-[#4D5E56] dark:text-[#A8BEB3] leading-relaxed">
                    Parque Nacional Natural con la mayor diversidad de ranas y
                    fuentes cristalinas del oriente caldense.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#FAFAF8] dark:bg-[#0F2C22] border border-[#E5E7E3] dark:border-[#1E4436]">
                  <p className="font-display font-bold text-sm text-[#111D18] dark:text-[#F3F8F5]">
                    Río La Miel y Tasajos
                  </p>
                  <p className="mt-1 text-xs text-[#4D5E56] dark:text-[#A8BEB3] leading-relaxed">
                    Corredores hídricos que integran a Samaná con Norcasia y
                    Victoria en ecoturismo y pesca artesanal.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#FAFAF8] dark:bg-[#0F2C22] border border-[#E5E7E3] dark:border-[#1E4436]">
                  <p className="font-display font-bold text-sm text-[#111D18] dark:text-[#F3F8F5]">
                    Café, cacao y panela
                  </p>
                  <p className="mt-1 text-xs text-[#4D5E56] dark:text-[#A8BEB3] leading-relaxed">
                    Economía campesina de montaña impulsada por familias de
                    Berlín, Encimadas, San Diego y el casco urbano.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 text-xs text-[#576760] dark:text-[#96AEA3]">
                <MapPin className="w-4 h-4 text-[#16654E] dark:text-[#4CD4A8]" aria-hidden="true" />
                <span>Departamento de Caldas, Colombia · Oriente Caldense</span>
              </div>
            </div>
          </div>
        )}

        {/* 3. Listener Participation Modal */}
        {modal.kind === 'participation' && (
          <div className="p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#16654E] dark:text-[#4CD4A8]">
              Participación de oyentes
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#111D18] dark:text-[#F3F8F5]">
              {modal.mode === 'cancion'
                ? 'Pedir una canción al aire'
                : 'Enviar un saludo regional'}
            </h2>

            {submitted ? (
              <div className="mt-6 p-6 rounded-xl bg-[#ECF6F2] dark:bg-[#113327] border border-[#CFE0D9] dark:border-[#234A3C] text-center">
                <CheckCircle2 className="w-10 h-10 text-[#16654E] dark:text-[#4CD4A8] mx-auto" />
                <h3 className="mt-3 font-display text-lg font-bold text-[#111D18] dark:text-[#F3F8F5]">
                  ¡Mensaje recibido en cabina!
                </h3>
                <p className="mt-1 text-sm text-[#4D5E56] dark:text-[#AFC3B9]">
                  Tu participación ya aparece en el muro de oyentes y será leída
                  por nuestros locutores.
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="mt-5 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#16654E] text-white hover:bg-[#114E3C] cursor-pointer"
                >
                  Volver a la emisora
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => handleCommunitySubmit(e, modal.mode)}
                className="mt-5 space-y-4"
              >
                {formError && (
                  <p className="text-xs font-medium text-red-700 dark:text-red-200 bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 rounded-lg px-3 py-2">
                    {formError}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#3A4A43] dark:text-[#C0D3CA] mb-1.5">
                      Tu nombre
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ej. María Fernanda López"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white dark:bg-[#071913] border border-[#DCE5E0] dark:border-[#234A3C] text-[#111D18] dark:text-[#F3F8F5] placeholder:text-[#6B7C74] dark:placeholder:text-[#7F9A8E] focus:outline-none focus:border-[#16654E] dark:focus:border-[#4CD4A8]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#3A4A43] dark:text-[#C0D3CA] mb-1.5">
                      Vereda, corregimiento o ciudad
                    </label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Ej. Florencia, Samaná"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white dark:bg-[#071913] border border-[#DCE5E0] dark:border-[#234A3C] text-[#111D18] dark:text-[#F3F8F5] placeholder:text-[#6B7C74] dark:placeholder:text-[#7F9A8E] focus:outline-none focus:border-[#16654E] dark:focus:border-[#4CD4A8]"
                    />
                  </div>
                </div>

                {modal.mode === 'cancion' && (
                  <div>
                    <label className="block text-xs font-semibold text-[#3A4A43] dark:text-[#C0D3CA] mb-1.5">
                      Canción y artista
                    </label>
                    <input
                      type="text"
                      value={artist}
                      onChange={(e) => setArtist(e.target.value)}
                      placeholder="Ej. Soy Campesino — Los Relicarios"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white dark:bg-[#071913] border border-[#DCE5E0] dark:border-[#234A3C] text-[#111D18] dark:text-[#F3F8F5] placeholder:text-[#6B7C74] dark:placeholder:text-[#7F9A8E] focus:outline-none focus:border-[#16654E] dark:focus:border-[#4CD4A8]"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-[#3A4A43] dark:text-[#C0D3CA] mb-1.5">
                    {modal.mode === 'cancion'
                      ? 'Dedicatoria o mensaje'
                      : 'Tu saludo para nuestra tierra'}
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Escribe aquí tu saludo o dedicatoria..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white dark:bg-[#071913] border border-[#DCE5E0] dark:border-[#234A3C] text-[#111D18] dark:text-[#F3F8F5] placeholder:text-[#6B7C74] dark:placeholder:text-[#7F9A8E] focus:outline-none focus:border-[#16654E] dark:focus:border-[#4CD4A8]"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="px-4 py-2.5 rounded-lg text-sm font-medium text-[#4D5E56] dark:text-[#A8BEB3] hover:bg-[#EFF3F0] dark:hover:bg-[#13382B] cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-lg text-sm font-bold bg-[#F59E0B] text-[#0B1F17] hover:bg-[#FBBF24] cursor-pointer"
                  >
                    {modal.mode === 'cancion' ? 'Enviar petición' : 'Enviar saludo'}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* 4. Advertise / Contact Modal */}
        {(modal.kind === 'advertise' || modal.kind === 'contact') && (
          <div className="p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#16654E] dark:text-[#4CD4A8]">
              {modal.kind === 'advertise' ? 'Pauta comercial' : 'Contacto directo'}
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#111D18] dark:text-[#F3F8F5]">
              {modal.kind === 'advertise'
                ? 'Anuncia tu negocio en Samaná Online Estéreo'
                : 'Escríbenos a la emisora'}
            </h2>
            <p className="mt-1.5 text-sm text-[#4D5E56] dark:text-[#AFC3B9]">
              {modal.kind === 'advertise'
                ? 'Conecta tu marca, finca turística o comercio con miles de oyentes en el Oriente de Caldas.'
                : 'Comparte notas comunitarias, eventos culturales o mensajes para nuestra redacción.'}
            </p>

            {submitted ? (
              <div className="mt-6 p-6 rounded-xl bg-[#ECF6F2] dark:bg-[#113327] border border-[#CFE0D9] dark:border-[#234A3C] text-center">
                <CheckCircle2 className="w-10 h-10 text-[#16654E] dark:text-[#4CD4A8] mx-auto" />
                <h3 className="mt-3 font-display text-lg font-bold text-[#111D18] dark:text-[#F3F8F5]">
                  Solicitud enviada correctamente
                </h3>
                <p className="mt-1 text-sm text-[#4D5E56] dark:text-[#AFC3B9]">
                  Nuestro equipo de coordinación en Samaná te responderá muy pronto.
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="mt-5 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#16654E] text-white hover:bg-[#114E3C] cursor-pointer"
                >
                  Cerrar
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="mt-5 space-y-4">
                {formError && (
                  <p className="text-xs font-medium text-red-700 dark:text-red-200 bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 rounded-lg px-3 py-2">
                    {formError}
                  </p>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#3A4A43] dark:text-[#C0D3CA] mb-1.5">
                      Nombre o empresa
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nombre completo"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white dark:bg-[#071913] border border-[#DCE5E0] dark:border-[#234A3C] text-[#111D18] dark:text-[#F3F8F5] placeholder:text-[#6B7C74] dark:placeholder:text-[#7F9A8E] focus:outline-none focus:border-[#16654E] dark:focus:border-[#4CD4A8]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#3A4A43] dark:text-[#C0D3CA] mb-1.5">
                      Correo electrónico
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="correo@ejemplo.com"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white dark:bg-[#071913] border border-[#DCE5E0] dark:border-[#234A3C] text-[#111D18] dark:text-[#F3F8F5] placeholder:text-[#6B7C74] dark:placeholder:text-[#7F9A8E] focus:outline-none focus:border-[#16654E] dark:focus:border-[#4CD4A8]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#3A4A43] dark:text-[#C0D3CA] mb-1.5">
                    Mensaje
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Cuéntanos cómo podemos ayudarte..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white dark:bg-[#071913] border border-[#DCE5E0] dark:border-[#234A3C] text-[#111D18] dark:text-[#F3F8F5] placeholder:text-[#6B7C74] dark:placeholder:text-[#7F9A8E] focus:outline-none focus:border-[#16654E] dark:focus:border-[#4CD4A8]"
                  />
                </div>
                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="px-4 py-2.5 rounded-lg text-sm font-medium text-[#4D5E56] dark:text-[#A8BEB3] hover:bg-[#EFF3F0] dark:hover:bg-[#13382B] cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#16654E] text-white hover:bg-[#114E3C] cursor-pointer"
                  >
                    Enviar mensaje
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* 5. Privacy Policy Modal */}
        {modal.kind === 'privacy' && (
          <div className="p-6 sm:p-8 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#16654E] dark:text-[#4CD4A8]">
              Información legal
            </p>
            <h2 className="font-display text-2xl font-bold text-[#111D18] dark:text-[#F3F8F5]">
              Política de privacidad
            </h2>
            <p className="text-sm text-[#4D5E56] dark:text-[#AFC3B9] leading-relaxed">
              En Samaná Online Estéreo respetamos la privacidad de nuestros
              oyentes. Los datos ingresados en los formularios de saludos,
              peticiones musicales o contacto se utilizan únicamente para dar
              lectura al aire o responder consultas directas sobre programación y
              pauta regional.
            </p>
            <p className="text-sm text-[#4D5E56] dark:text-[#AFC3B9] leading-relaxed">
              No comercializamos ni cedemos listas de correos a terceros. Puedes
              solicitar el retiro de cualquier mensaje publicado escribiendo a
              nuestro equipo de coordinación en Samaná, Caldas.
            </p>
          </div>
        )}

        {/* 6. Stream URL Config Modal */}
        {modal.kind === 'streamConfig' && (
          <div className="p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#16654E] dark:text-[#4CD4A8]">
              Administración de señal
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#111D18] dark:text-[#F3F8F5]">
              Configurar transmisión en vivo
            </h2>
            <p className="mt-1.5 text-sm text-[#4D5E56] dark:text-[#AFC3B9]">
              Conecta tu servidor Icecast, Shoutcast o flujo MP3 directo. Si lo
              dejas vacío, el reproductor usará la señal ambiental regional de
              demostración.
            </p>

            <form onSubmit={handleStreamSave} className="mt-5 space-y-4">
              {formError && (
                <p className="text-xs font-medium text-red-700 dark:text-red-200 bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 rounded-lg px-3 py-2">
                  {formError}
                </p>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#3A4A43] dark:text-[#C0D3CA] mb-1.5">
                  URL del stream de audio (MP3 / Icecast / AAC)
                </label>
                <input
                  type="text"
                  value={draftUrl}
                  onChange={(e) => setDraftUrl(e.target.value)}
                  placeholder="https://tu-servidor-radio.com/stream"
                  className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg bg-white dark:bg-[#071913] border border-[#DCE5E0] dark:border-[#234A3C] text-[#111D18] dark:text-[#F3F8F5] placeholder:text-[#6B7C74] dark:placeholder:text-[#7F9A8E] focus:outline-none focus:border-[#16654E] dark:focus:border-[#4CD4A8]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3A4A43] dark:text-[#C0D3CA] mb-1.5">
                  Nombre personalizado del programa actual (opcional)
                </label>
                <input
                  type="text"
                  value={draftShowTitle}
                  onChange={(e) => setDraftShowTitle(e.target.value)}
                  placeholder="Ej. Especial Feria de Samaná"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white dark:bg-[#071913] border border-[#DCE5E0] dark:border-[#234A3C] text-[#111D18] dark:text-[#F3F8F5] placeholder:text-[#6B7C74] dark:placeholder:text-[#7F9A8E] focus:outline-none focus:border-[#16654E] dark:focus:border-[#4CD4A8]"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-4 py-2.5 rounded-lg text-sm font-medium text-[#4D5E56] dark:text-[#A8BEB3] hover:bg-[#EFF3F0] dark:hover:bg-[#13382B] cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#16654E] text-white hover:bg-[#114E3C] cursor-pointer"
                >
                  Guardar configuración
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

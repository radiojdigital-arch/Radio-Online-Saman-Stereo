import { CheckCircle2, Loader2, MapPin, ShieldAlert, ShieldCheck, X } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { IMAGES, NewsArticle } from '../data/radioData';

const CATEGORY_LABELS: Record<string, string> = {
  odio: 'Discurso de odio',
  groserias: 'Groserías o lenguaje ofensivo',
  politica: 'Contenido político',
  racismo: 'Racismo o discriminación',
  acoso: 'Acoso o datos personales',
  sexual: 'Contenido sexual',
  violencia: 'Violencia o temas ilegales',
  spam: 'Spam o enlaces no permitidos',
  otro: 'No apto para publicación'
};

interface ModerationRejection {
  category: string;
  reason: string;
}

export type ModalType =
  | null
  | { kind: 'article'; article: NewsArticle }
  | { kind: 'region' }
  | { kind: 'participation'; mode: 'saludo' | 'cancion' }
  | { kind: 'advertise' }
  | { kind: 'contact' }
  | { kind: 'privacy' };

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
}

export function Modals({
  modal,
  onClose,
  onSubmitCommunityMessage
}: ModalsProps) {
  const [name, setName] = useState('');
  const [location, setLocation] = useState('Samaná, Caldas');
  const [artist, setArtist] = useState('');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [rejection, setRejection] = useState<ModerationRejection | null>(null);

  if (!modal) return null;

  const resetAndClose = () => {
    setFormError('');
    setRejection(null);
    setIsChecking(false);
    setSubmitted(false);
    setName('');
    setArtist('');
    setMessage('');
    setEmail('');
    onClose();
  };

  const clearReviewAlerts = () => {
    if (formError) setFormError('');
    if (rejection) setRejection(null);
  };

  const handleCommunitySubmit = async (
    e: FormEvent,
    mode: 'saludo' | 'cancion'
  ) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanLocation = location.trim();
    const cleanArtist = artist.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanLocation || !cleanMessage) {
      setRejection(null);
      setFormError('Por favor completa tu nombre, ubicación y mensaje.');
      return;
    }
    if (mode === 'cancion' && !cleanArtist) {
      setRejection(null);
      setFormError('Indícanos el nombre de la canción o el artista.');
      return;
    }
    if (
      cleanName.length > 80 ||
      cleanLocation.length > 80 ||
      cleanArtist.length > 120 ||
      cleanMessage.length > 600
    ) {
      setRejection(null);
      setFormError('El mensaje es demasiado largo. Por favor acórtalo un poco.');
      return;
    }

    setFormError('');
    setRejection(null);
    setIsChecking(true);

    try {
      const response = await fetch('/api/moderate-message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode,
          name: cleanName,
          location: cleanLocation,
          artist: mode === 'cancion' ? cleanArtist : undefined,
          content: cleanMessage
        })
      });

      const data = (await response.json().catch(() => null)) as
        | { approved?: boolean; category?: string; reason?: string; error?: string }
        | null;

      if (!response.ok || !data || typeof data.approved !== 'boolean') {
        setFormError(
          data?.error ||
            'No pudimos revisar tu mensaje en este momento. Intenta nuevamente.'
        );
        return;
      }

      if (!data.approved) {
        setRejection({
          category: data.category || 'otro',
          reason:
            data.reason ||
            'El mensaje no cumple con nuestras normas de respeto y convivencia.'
        });
        return;
      }

      onSubmitCommunityMessage({
        type: mode,
        name: cleanName,
        location: cleanLocation,
        content: cleanMessage,
        artist: mode === 'cancion' ? cleanArtist : undefined
      });
      setSubmitted(true);
    } catch {
      setFormError(
        'Error de conexión al revisar tu mensaje. Verifica tu red e intenta nuevamente.'
      );
    } finally {
      setIsChecking(false);
    }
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
                  ¡Mensaje aprobado y recibido en cabina!
                </h3>
                <p className="mt-1 text-sm text-[#4D5E56] dark:text-[#AFC3B9]">
                  Tu participación pasó la revisión de convivencia, ya aparece en el
                  muro de oyentes y será leída por nuestros locutores.
                </p>
                <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#16654E] dark:text-[#4CD4A8]">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Verificado como apto para nuestra comunidad</span>
                </p>
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#16654E] text-white hover:bg-[#114E3C] cursor-pointer"
                  >
                    Volver a la emisora
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => void handleCommunitySubmit(e, modal.mode)}
                className="mt-5 space-y-4"
              >
                {formError && (
                  <p
                    role="alert"
                    className="text-xs font-medium text-red-700 dark:text-red-200 bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 rounded-lg px-3.5 py-2.5"
                  >
                    {formError}
                  </p>
                )}

                {rejection && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/50 p-4 text-red-900 dark:text-red-100"
                  >
                    <div className="flex items-start gap-2.5">
                      <ShieldAlert
                        className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-bold uppercase tracking-[0.08em] text-red-700 dark:text-red-300">
                          Mensaje no aprobado ·{' '}
                          {CATEGORY_LABELS[rejection.category] || 'No apto para publicación'}
                        </p>
                        <p className="mt-1 text-xs sm:text-sm leading-relaxed">
                          {rejection.reason}
                        </p>
                        <p className="mt-1.5 text-xs text-red-700/90 dark:text-red-200/85">
                          Edita tu texto con un mensaje respetuoso e inténtalo nuevamente.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#3A4A43] dark:text-[#C0D3CA] mb-1.5">
                      Tu nombre
                    </label>
                    <input
                      type="text"
                      value={name}
                      maxLength={80}
                      disabled={isChecking}
                      onChange={(e) => {
                        setName(e.target.value);
                        clearReviewAlerts();
                      }}
                      placeholder="Ej. María Fernanda López"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white dark:bg-[#071913] border border-[#DCE5E0] dark:border-[#234A3C] text-[#111D18] dark:text-[#F3F8F5] placeholder:text-[#6B7C74] dark:placeholder:text-[#7F9A8E] focus:outline-none focus:border-[#16654E] dark:focus:border-[#4CD4A8] disabled:opacity-60"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#3A4A43] dark:text-[#C0D3CA] mb-1.5">
                      Vereda, corregimiento o ciudad
                    </label>
                    <input
                      type="text"
                      value={location}
                      maxLength={80}
                      disabled={isChecking}
                      onChange={(e) => {
                        setLocation(e.target.value);
                        clearReviewAlerts();
                      }}
                      placeholder="Ej. Florencia, Samaná"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white dark:bg-[#071913] border border-[#DCE5E0] dark:border-[#234A3C] text-[#111D18] dark:text-[#F3F8F5] placeholder:text-[#6B7C74] dark:placeholder:text-[#7F9A8E] focus:outline-none focus:border-[#16654E] dark:focus:border-[#4CD4A8] disabled:opacity-60"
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
                      maxLength={120}
                      disabled={isChecking}
                      onChange={(e) => {
                        setArtist(e.target.value);
                        clearReviewAlerts();
                      }}
                      placeholder="Ej. Soy Campesino — Los Relicarios"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white dark:bg-[#071913] border border-[#DCE5E0] dark:border-[#234A3C] text-[#111D18] dark:text-[#F3F8F5] placeholder:text-[#6B7C74] dark:placeholder:text-[#7F9A8E] focus:outline-none focus:border-[#16654E] dark:focus:border-[#4CD4A8] disabled:opacity-60"
                    />
                  </div>
                )}

                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-1.5">
                    <label className="block text-xs font-semibold text-[#3A4A43] dark:text-[#C0D3CA]">
                      {modal.mode === 'cancion'
                        ? 'Dedicatoria o mensaje'
                        : 'Tu saludo para nuestra tierra'}
                    </label>
                    <span className="font-mono text-[11px] tabular-nums text-[#64756D] dark:text-[#8FA89C]">
                      {message.length}/600
                    </span>
                  </div>
                  <textarea
                    rows={3}
                    value={message}
                    maxLength={600}
                    disabled={isChecking}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      clearReviewAlerts();
                    }}
                    placeholder="Escribe aquí tu saludo o dedicatoria..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white dark:bg-[#071913] border border-[#DCE5E0] dark:border-[#234A3C] text-[#111D18] dark:text-[#F3F8F5] placeholder:text-[#6B7C74] dark:placeholder:text-[#7F9A8E] focus:outline-none focus:border-[#16654E] dark:focus:border-[#4CD4A8] disabled:opacity-60"
                  />
                </div>

                <div className="pt-1 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={resetAndClose}
                    disabled={isChecking}
                    className="px-4 py-2.5 rounded-lg text-sm font-medium text-[#4D5E56] dark:text-[#A8BEB3] hover:bg-[#EFF3F0] dark:hover:bg-[#13382B] cursor-pointer disabled:opacity-50"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={isChecking}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold bg-[#F59E0B] text-[#0B1F17] hover:bg-[#FBBF24] cursor-pointer disabled:opacity-75 disabled:cursor-wait"
                  >
                    {isChecking ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>Revisando mensaje...</span>
                      </>
                    ) : (
                      <span>
                        {modal.mode === 'cancion'
                          ? 'Revisar y enviar petición'
                          : 'Revisar y enviar saludo'}
                      </span>
                    )}
                  </button>
                </div>

                {/* Serious Community Responsibility Notice */}
                <div
                  role="note"
                  className="mt-4 pt-4 border-t border-[#E5E7E3] dark:border-[#18352A]"
                >
                  <div className="flex items-start gap-2.5 rounded-xl border border-amber-300/80 dark:border-amber-700/60 bg-amber-50/90 dark:bg-amber-950/35 px-3.5 py-3 text-amber-950 dark:text-amber-100">
                    <ShieldAlert
                      className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-[11px] sm:text-xs leading-relaxed">
                      <strong className="font-bold">Aviso importante:</strong> Samaná en
                      Línea Estéreo es un espacio familiar y de respeto. Por favor envía
                      mensajes serios y libres de{' '}
                      <strong className="font-semibold">
                        odio, groserías, vulgaridades, política partidista, racismo,
                        discriminación, acoso o violencia
                      </strong>
                      . Todo saludo y petición de canción se revisa automáticamente antes
                      de publicarse y los mensajes inapropiados serán rechazados.
                    </p>
                  </div>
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
      </div>
    </div>
  );
}

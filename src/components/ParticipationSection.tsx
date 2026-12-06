import { MessageSquare, Mic, Music2 } from 'lucide-react';
import { CommunityMessage } from '../data/radioData';

interface ParticipationSectionProps {
  messages: CommunityMessage[];
  onOpenGreetingModal: () => void;
  onOpenSongRequestModal: () => void;
}

export function ParticipationSection({
  messages,
  onOpenGreetingModal,
  onOpenSongRequestModal
}: ParticipationSectionProps) {
  return (
    <section
      id="participa"
      className="py-14 lg:py-20 bg-[#ECF6F2] border-t border-[#D3E6DF]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Callout Banner matching screenshots 4 & 5 */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="flex items-start sm:items-center gap-5">
            <div className="w-16 h-16 rounded-full bg-[#1B6E57] text-white flex items-center justify-center shrink-0 shadow-xs">
              <Mic className="w-7 h-7" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#16654E]">
                Esta radio también es tuya
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111D18] [text-wrap:balance]">
                ¡Tu voz también suena aquí!
              </h2>
              <p className="mt-1 text-sm sm:text-base text-[#4D5E56]">
                Un saludo, una canción, una historia. Queremos escucharte.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenGreetingModal}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold bg-white text-[#111D18] border border-[#CFE0D9] hover:border-[#94B8AA] transition-colors shadow-xs cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16654E]"
            >
              <MessageSquare className="w-4 h-4 text-[#16654E]" aria-hidden="true" />
              <span>Enviar un saludo</span>
            </button>

            <button
              type="button"
              onClick={onOpenSongRequestModal}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-bold bg-[#F59E0B] text-[#0B1F17] hover:bg-[#FBBF24] transition-colors shadow-xs cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2E22]"
            >
              <Music2 className="w-4 h-4" aria-hidden="true" />
              <span>Pedir una canción</span>
            </button>
          </div>
        </div>

        {/* Live Listener Wall */}
        {messages.length > 0 && (
          <div className="mt-10 pt-8 border-t border-[#D3E6DF]">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#16654E] mb-4">
              Mensajes recientes de oyentes
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {messages.slice(0, 3).map((msg) => (
                <div
                  key={msg.id}
                  className="bg-white/90 rounded-xl p-5 border border-[#D5E6DF]"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-[#576760]">
                    <span className="font-semibold text-[#16654E]">
                      {msg.type === 'cancion' ? 'Canción pedida' : 'Saludo al aire'}
                    </span>
                    <span>{msg.timestamp}</span>
                  </div>

                  {msg.artist && (
                    <p className="mt-2 font-display text-sm font-bold text-[#111D18]">
                      {msg.artist}
                    </p>
                  )}

                  <p className="mt-1.5 text-sm text-[#3A4A43] leading-relaxed">
                    “{msg.content}”
                  </p>

                  <p className="mt-3 text-xs font-medium text-[#111D18]">
                    {msg.name}
                    <span className="font-normal text-[#576760]">
                      {' '}
                      · {msg.location}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

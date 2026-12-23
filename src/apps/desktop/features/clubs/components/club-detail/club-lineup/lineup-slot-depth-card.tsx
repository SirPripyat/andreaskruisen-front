import { InfoIcon, MousePointerClickIcon } from 'lucide-react';
import {
  getSlotDepthNotes,
  getSlotDrop,
  type SlotDepth,
} from '@/features/season/team-detail';
import { KICKER_CLASS } from '../club-detail-constants';
import { LineupDepthRow } from './lineup-depth-row';

type LineupSlotDepthCardProps = {
  slot: SlotDepth | undefined;
};

// Fila da vaga clicada no campo: titular e reservas imediatos, quanto o
// time perde em cada troca e os avisos (improvisado, vaga sem reserva).
export const LineupSlotDepthCard = ({ slot }: LineupSlotDepthCardProps) => {
  if (!slot?.player || slot.starterOverall === null)
    return (
      <section
        className={
          'flex items-center gap-3 rounded-2xl border border-border-strong border-dashed p-4.5 text-muted-foreground text-sm'
        }
      >
        <MousePointerClickIcon className={'size-5 shrink-0'} />
        {'Clique numa vaga do campo para ver quem entra nela.'}
      </section>
    );

  const notes = getSlotDepthNotes(slot);

  return (
    <section
      aria-labelledby={'lineup-slot-title'}
      className={
        'flex flex-col gap-3.5 rounded-2xl border border-accent/45 bg-accent/5 p-4.5'
      }
    >
      <div className={'flex items-baseline justify-between gap-3'}>
        <h2
          id={'lineup-slot-title'}
          className={
            'font-display font-extrabold text-[26px] uppercase leading-none tracking-wide'
          }
        >
          {`Vaga ${slot.depthPosition}`}
        </h2>
        <span className={KICKER_CLASS}>{'Quem entra, em ordem'}</span>
      </div>

      <ol className={'flex flex-col gap-2'}>
        <LineupDepthRow
          label={'Titular'}
          player={slot.player}
          overall={slot.starterOverall}
        />
        {slot.reserves.map((reserve, index) => (
          <LineupDepthRow
            key={reserve.player.id}
            label={`${index + 1}º res.`}
            player={reserve.player}
            overall={reserve.overall}
            isImprovised={!reserve.isNatural}
            drop={getSlotDrop(slot, reserve.overall)}
          />
        ))}
      </ol>

      {slot.reserves.length === 0 && (
        <p className={'text-critical text-sm'}>
          {'Sem reservas no elenco pra essa vaga.'}
        </p>
      )}

      {notes.map((note) => (
        <p
          key={note}
          className={
            'flex gap-2.5 rounded-xl border border-warning/35 bg-warning/10 px-3.5 py-3 text-[13px] leading-snug'
          }
        >
          <InfoIcon className={'mt-0.5 size-4.5 shrink-0 text-warning'} />
          {note}
        </p>
      ))}

      <span className={'text-muted-foreground text-xs'}>
        {'Clique em outra vaga do campo para ver a fila dela.'}
      </span>
    </section>
  );
};

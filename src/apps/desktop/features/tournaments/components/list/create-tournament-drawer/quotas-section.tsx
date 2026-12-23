import { CheckIcon } from 'lucide-react';
import { Switch } from '@/components';
import {
  QUOTA_CONFEDERATIONS,
  sumConfederationQuotas,
} from '@/features/season/tournaments';
import { cn } from '@/lib';
import {
  QUOTA_BAR_CLASSES,
  type useCreateTournamentForm,
} from '@/shared/features/tournaments';
import { QuotaStepperCard } from './quota-stepper-card';
import { SectionTitle } from './section-title';

type QuotasSectionProps = {
  wizard: ReturnType<typeof useCreateTournamentForm>;
};

export const QuotasSection = ({ wizard }: QuotasSectionProps) => {
  const { useQuotas, confederationQuotas, maxTeamsNumber, setValue } = wizard;
  const maxTeams = maxTeamsNumber ?? 0;
  const distributed = sumConfederationQuotas(confederationQuotas);
  const remaining = maxTeams - distributed;
  const isComplete = maxTeams > 0 && remaining === 0;

  return (
    <section aria-labelledby={'sec-cotas'} className={'flex flex-col gap-3.5'}>
      <SectionTitle id={'sec-cotas'} title={'Cotas por região'}>
        <Switch
          aria-labelledby={'sec-cotas'}
          checked={useQuotas}
          onCheckedChange={(checked) =>
            setValue('useConfederationQuotas', checked)
          }
        />
      </SectionTitle>

      {!useQuotas && (
        <p
          className={
            'max-w-140 text-[13px] text-muted-foreground leading-normal'
          }
        >
          {
            'Desligado: você escolhe todos os times no elenco, ou completa pelos melhores overalls. Ligue pra definir quantos times de cada confederação entram e deixar o resto pro sorteio.'
          }
        </p>
      )}

      {useQuotas && (
        <>
          <div className={'grid grid-cols-4 gap-2'}>
            {QUOTA_CONFEDERATIONS.map((confederation) => (
              <QuotaStepperCard
                key={confederation}
                confederation={confederation}
                value={confederationQuotas[confederation] ?? 0}
                canAdd={remaining > 0}
                onChange={(value) =>
                  setValue(`confederationQuotas.${confederation}`, value)
                }
              />
            ))}
          </div>

          <div className={'flex items-center gap-3.5'}>
            <div
              aria-hidden={'true'}
              className={'flex h-2 flex-1 gap-0.75 rounded-full bg-border/40'}
            >
              {maxTeams > 0 &&
                QUOTA_CONFEDERATIONS.map((confederation) => {
                  const value = confederationQuotas[confederation] ?? 0;
                  if (value <= 0) return null;
                  return (
                    <span
                      key={confederation}
                      className={cn(
                        'rounded-full transition-all',
                        QUOTA_BAR_CLASSES[confederation],
                      )}
                      style={{ width: `${(value / maxTeams) * 100}%` }}
                    />
                  );
                })}
            </div>
            <span
              className={cn(
                'flex items-center gap-1.5 font-mono text-[13px]',
                isComplete ? 'text-success' : 'text-muted-foreground',
              )}
            >
              {isComplete && (
                <CheckIcon aria-hidden={'true'} className={'size-3.5'} />
              )}
              {maxTeams > 0
                ? `${distributed} de ${maxTeams} vagas`
                : 'Escolha a quantidade de times'}
            </span>
          </div>
        </>
      )}
    </section>
  );
};

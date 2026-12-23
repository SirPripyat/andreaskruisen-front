import { MVP_INDEX_RULES } from '@/features/season/mvp-election';

export const MvpIndexRules = () => (
  <section
    aria-labelledby={'mvp-index-rules'}
    className={'flex flex-col gap-3.5 rounded-2xl border px-6 py-5'}
  >
    <h3
      id={'mvp-index-rules'}
      className={
        'font-semibold text-[13px] text-muted-foreground uppercase tracking-[0.06em]'
      }
    >
      {'Como o índice é calculado'}
    </h3>
    <dl
      className={
        'grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-x-6 gap-y-3'
      }
    >
      {MVP_INDEX_RULES.map((rule) => (
        <div key={rule.label} className={'flex justify-between gap-2'}>
          <dt className={'text-muted-foreground'}>{rule.label}</dt>
          <dd className={'font-mono font-semibold'}>{rule.points}</dd>
        </div>
      ))}
    </dl>
  </section>
);

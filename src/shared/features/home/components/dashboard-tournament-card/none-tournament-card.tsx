import { Card } from '@/components';

export const NoneTournamentCard = () => {
  return (
    <Card size={'lg'}>
      <h2 className={'font-semibold text-sm'}>{'Torneio'}</h2>
      <p className={'text-muted-foreground text-sm'}>
        {'Seu time ainda não está em nenhum torneio desta temporada.'}
      </p>
    </Card>
  );
};

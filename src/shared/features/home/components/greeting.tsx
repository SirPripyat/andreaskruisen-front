import { useUserStore } from '@/stores';

export const Greeting = () => {
  const { user } = useUserStore();

  const firstName = user?.name.trim().split(/\s+/)[0];

  const nameText = firstName ? `Olá, ${firstName}` : 'Olá';

  return (
    <div className={'flex flex-col gap-1.5'}>
      <span></span>
      <h1
        className={
          'font-display text-[44px] font-black uppercase leading-[0.9] text-balance md:text-[56px]'
        }
      >
        {nameText}
      </h1>
    </div>
  );
};

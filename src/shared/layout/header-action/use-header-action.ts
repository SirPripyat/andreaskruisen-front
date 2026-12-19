import { useEffect, useLayoutEffect, useRef } from 'react';
import { type HeaderAction, useHeaderActionStore } from './header-action-store';

type UseHeaderActionParams = HeaderAction & {
  // true = a tela não tem ação agora (ex.: nada pra simular) — o botão some.
  hidden?: boolean;
};

// Registra a ação principal da tela (o botão do header) enquanto a tela
// estiver montada. O onClick fica num ref pra não re-registrar a cada render.
export const useHeaderAction = ({
  label,
  icon,
  onClick,
  disabled,
  badge,
  hidden,
}: UseHeaderActionParams) => {
  const setAction = useHeaderActionStore((s) => s.setAction);
  const onClickRef = useRef(onClick);

  useLayoutEffect(() => {
    onClickRef.current = onClick;
  });

  useEffect(() => {
    if (hidden) {
      setAction(null);
      return;
    }

    setAction({
      label,
      icon,
      disabled,
      badge,
      onClick: () => onClickRef.current(),
    });

    return () => setAction(null);
  }, [label, icon, disabled, badge, hidden, setAction]);
};

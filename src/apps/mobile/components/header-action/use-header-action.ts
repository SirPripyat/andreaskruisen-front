import { useEffect, useLayoutEffect, useRef } from 'react';
import { type HeaderAction, useHeaderActionStore } from './header-action-store';

// Registra a ação principal da tela (o botão + do header mobile) enquanto a
// tela estiver montada. O onClick fica num ref pra não re-registrar a cada
// render.
export const useHeaderAction = ({
  label,
  icon,
  onClick,
  disabled,
  badge,
}: HeaderAction) => {
  const setAction = useHeaderActionStore((s) => s.setAction);
  const onClickRef = useRef(onClick);

  useLayoutEffect(() => {
    onClickRef.current = onClick;
  });

  useEffect(() => {
    setAction({
      label,
      icon,
      disabled,
      badge,
      onClick: () => onClickRef.current(),
    });

    return () => setAction(null);
  }, [label, icon, disabled, badge, setAction]);
};

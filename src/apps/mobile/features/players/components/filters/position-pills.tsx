import { Button } from '@/components/ui';
import { POSITION_CODES, type PositionCode } from '@/features/admin/players';
import {
  cn,
  getPositionGroup,
  getPositionGroupClassName,
  type PositionGroup,
} from '@/lib';

const GROUP_ORDER: PositionGroup[] = ['GOL', 'DEF', 'MID', 'ATT'];

// Uma linha por setor: GOL / ZAG LD LE / VOL MC MD ME MEI / PE PD ATA.
const POSITION_ROWS = GROUP_ORDER.map((group) =>
  POSITION_CODES.filter((code) => getPositionGroup(code) === group),
);

type PositionPillsProps = {
  value: PositionCode[];
  onValueChange: (positions: PositionCode[]) => void;
};

export const PositionPills = ({ value, onValueChange }: PositionPillsProps) => {
  const toggle = (code: PositionCode) =>
    onValueChange(
      value.includes(code)
        ? value.filter((selected) => selected !== code)
        : [...value, code],
    );

  return (
    <div className={'flex flex-col gap-2'}>
      {POSITION_ROWS.map((codes) => (
        <div key={codes[0]} className={'flex flex-wrap gap-2'}>
          {codes.map((code) => {
            const isActive = value.includes(code);

            return (
              <Button
                variant={'unstyled'}
                key={code}
                type={'button'}
                aria-pressed={isActive}
                onClick={() => toggle(code)}
                className={cn(
                  'h-9 min-w-14 rounded-[0.625rem] border px-3 font-mono font-semibold text-[13px] transition-colors active:scale-95',
                  isActive
                    ? cn('border-current', getPositionGroupClassName(code))
                    : 'border-border-strong text-muted-foreground',
                )}
              >
                {code}
              </Button>
            );
          })}
        </div>
      ))}
    </div>
  );
};

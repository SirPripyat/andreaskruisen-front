import { Switch } from '@/components';

type SettingSwitchProps = {
  id: string;
  label: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
};

export const SettingSwitch = ({
  id,
  label,
  checked,
  onCheckedChange,
}: SettingSwitchProps) => (
  <div
    className={
      'flex items-center justify-between gap-3 rounded-xl border px-3.5 py-3'
    }
  >
    <label htmlFor={id} className={'text-[13px]'}>
      {label}
    </label>
    <Switch id={id} checked={checked} onCheckedChange={onCheckedChange} />
  </div>
);

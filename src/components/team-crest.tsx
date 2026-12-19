import { ShieldIcon } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib';

export type TeamCrestSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

const SIZE_CLASS: Record<TeamCrestSize, string> = {
  xs: 'size-4',
  sm: 'size-6',
  md: 'size-8',
  lg: 'size-11',
  xl: 'size-16',
  '2xl': 'size-24',
};

type TeamCrestProps = {
  crestUrl?: string | null;
  name?: string;
  size?: TeamCrestSize;
  className?: string;
};

// Escudo de time. O tamanho segue a escala de `size`; className fica para
// posição e moldura. Cai no ícone de escudo quando o time não tem escudo
// cadastrado ou a imagem falha ao carregar.
export const TeamCrest = ({
  crestUrl,
  name,
  size = 'md',
  className,
}: TeamCrestProps) => {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const showImage = !!crestUrl && crestUrl !== failedUrl;

  return (
    <span
      className={cn(
        'grid shrink-0 place-items-center overflow-hidden text-muted-foreground',
        SIZE_CLASS[size],
        className,
      )}
    >
      {showImage ? (
        <img
          src={crestUrl}
          alt={name ?? ''}
          className={'size-full object-contain'}
          onError={() => setFailedUrl(crestUrl)}
        />
      ) : (
        <ShieldIcon aria-hidden={true} className={'size-1/2'} />
      )}
    </span>
  );
};

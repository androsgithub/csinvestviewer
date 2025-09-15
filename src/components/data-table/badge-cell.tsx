import { cn } from '@/lib/utils';

interface BadgeCellProps {
  values: string[];
  colorMap?: Record<string, string>;
  showInitials?: boolean;
  className?: string;
}

export function BadgeCell({ values, colorMap = {}, showInitials = true, className }: BadgeCellProps) {
  const defaultColors = [
    'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
    'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
    'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
    'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
    'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
    'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-300'
  ];

  return (
    <div className={cn('flex gap-1', className)}>
      {values.map((value, index) => {
        const styles = colorMap[value] || defaultColors[index % defaultColors.length];
        const displayText = showInitials ? value.charAt(0) : value;

        return (
          <div
            key={value}
            className={cn(
              showInitials
                ? 'flex size-5 items-center justify-center rounded text-xs font-medium'
                : 'rounded px-2 py-1 text-xs font-medium',
              styles
            )}
            title={value}
          >
            {displayText}
          </div>
        );
      })}
    </div>
  );
}

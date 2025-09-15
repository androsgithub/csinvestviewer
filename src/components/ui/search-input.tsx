import type React from 'react';

import { ArrowRightIcon, SearchIcon, type LucideIcon } from 'lucide-react';
import { useId } from 'react';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface SearchInputProps {
  label?: string;
  placeholder?: string;
  onSubmit?: (value: string) => void;
  onChange?: (value: string) => void;
  value?: string;
  disabled?: boolean;
  className?: string;
  leftIcon?: LucideIcon | null;
  rightIcon?: LucideIcon | null;
  showLabel?: boolean;
  id?: string;
}

export default function SearchInput({
  label,
  placeholder = 'Search...',
  onSubmit,
  onChange,
  value,
  disabled = false,
  className = '',
  leftIcon: LeftIcon = SearchIcon,
  rightIcon: RightIcon = ArrowRightIcon,
  showLabel = true,
  id: providedId
}: SearchInputProps) {
  const generatedId = useId();
  const id = providedId || generatedId;

  const handleSubmit = () => {
    if (onSubmit && value) {
      onSubmit(value);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <div className={`*:not-first:mt-2 ${className}`}>
      {showLabel && <Label htmlFor={id}>{label}</Label>}
      <div className="relative">
        <Input
          id={id}
          className="peer ps-9 pe-9"
          placeholder={placeholder}
          type="search"
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
        />
        {LeftIcon && (
          <div className="text-muted-foreground/80 pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 peer-disabled:opacity-50">
            <LeftIcon size={16} />
          </div>
        )}
        {RightIcon && (
          <button
            className="text-muted-foreground/80 hover:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 absolute inset-y-0 end-0 flex h-full w-9 items-center justify-center rounded-e-md transition-[color,box-shadow] outline-none focus:z-10 focus-visible:ring-[3px] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
            aria-label="Submit search"
            type="submit"
            onClick={handleSubmit}
            disabled={disabled}
          >
            <RightIcon size={16} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}

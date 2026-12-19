'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { IconCheck, IconChevronDown } from '@tabler/icons-react';

import styles from './FilterDropdown.module.css';

export interface FilterOption {
  label: string;
  value: string;
}

interface FilterDropdownProps {
  label: string;
  value: string;
  options: FilterOption[];
  onChange: (value: string) => void;
}

export default function FilterDropdown({ label, value, options, onChange }: FilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const optionsId = useId();

  const selectedOption = options.find((option) => option.value === value);

  const displayValue = value ? (selectedOption?.label ?? label) : label;

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleClickOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !wrapperRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handleClickOutside);

    return () => {
      document.removeEventListener('pointerdown', handleClickOutside);
    };
  }, [isOpen]);

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div
      ref={wrapperRef}
      className={styles.dropdown}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && isOpen) {
          event.preventDefault();
          setIsOpen(false);
          triggerRef.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsOpen(false);
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        className={`${styles.trigger} ${isOpen ? styles.open : ''}`}
        onClick={() => setIsOpen((previous) => !previous)}
        aria-expanded={isOpen}
        aria-controls={isOpen ? optionsId : undefined}
        aria-label={`${label}: ${selectedOption?.label ?? 'All'}`}
      >
        <span className={styles.triggerText}>{displayValue}</span>

        <IconChevronDown size={18} stroke={1.5} className={styles.chevron} aria-hidden="true" />
      </button>

      {isOpen && (
        <ul id={optionsId} className={styles.options}>
          {options.map((option) => (
            <li key={option.value}>
              <button
                type="button"
                className={`${styles.option} ${option.value === value ? styles.selected : ''}`}
                aria-pressed={option.value === value}
                onClick={() => handleSelect(option.value)}
              >
                <span>{option.label}</span>

                {option.value === value && <IconCheck size={16} aria-hidden="true" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

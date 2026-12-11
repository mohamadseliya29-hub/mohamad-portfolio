import { useRef, type ReactNode, type MouseEvent } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

type Props = {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  download?: boolean | string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
  strength?: number;
};

export function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  download,
  target,
  rel,
  type = 'button',
  ariaLabel,
  strength = 0.35,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const handleMove = (e: MouseEvent) => {
    if (reduced || !ref.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    ref.current.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
  };

  const handleLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = 'translate(0px, 0px)';
  };

  const inner = (
    <span className="magnetic-inner inline-flex items-center gap-2">
      {children}
    </span>
  );

  const common = {
    className: `magnetic-btn inline-flex ${className}`,
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
    'aria-label': ariaLabel,
  };

  if (href) {
    return (
      <div ref={ref} className="magnetic-wrap inline-flex" style={{ transition: 'transform 220ms cubic-bezier(0.2, 0.8, 0.2, 1)' }}>
        <a
          {...common}
          href={href}
          onClick={onClick}
          download={download}
          target={target}
          rel={rel}
        >
          {inner}
        </a>
      </div>
    );
  }

  return (
    <div ref={ref} className="magnetic-wrap inline-flex" style={{ transition: 'transform 220ms cubic-bezier(0.2, 0.8, 0.2, 1)' }}>
      <button {...common} type={type} onClick={onClick}>
        {inner}
      </button>
    </div>
  );
}

import { useReveal } from '../hooks/useReveal';

const DELAY_CLASS = {
  0: '',
  1: 'reveal-delay-1',
  2: 'reveal-delay-2',
  3: 'reveal-delay-3',
};

export function Reveal({
  children,
  className = '',
  delay = 0,
  as = 'div',
}) {
  const [ref, isVisible] = useReveal();
  const delayClass = DELAY_CLASS[delay] || '';
  const combinedClass = `reveal ${isVisible ? 'is-visible' : ''} ${delayClass} ${className}`.trim();

  if (as === 'li') {
    return (
      <li ref={ref} className={combinedClass}>
        {children}
      </li>
    );
  }

  return (
    <div ref={ref} className={combinedClass}>
      {children}
    </div>
  );
}

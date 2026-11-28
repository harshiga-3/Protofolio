import useReveal from '../hooks/useReveal.js';

/** Wrapper that fades/slides its children in on scroll.
 *  variant: "reveal" (up) | "reveal-left" | "reveal-right" */
export default function Reveal({ variant = 'reveal', className = '', children, ...rest }) {
  const ref = useReveal();
  return (
    <div ref={ref} className={`${variant} ${className}`.trim()} {...rest}>
      {children}
    </div>
  );
}

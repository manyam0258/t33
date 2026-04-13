import Link from 'next/link';

interface ButtonProps {
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  type?: 'button' | 'submit';
  className?: string;
}

export default function Button({
  variant = 'primary', size = 'md',
  children, onClick, href, type = 'button', className = ''
}: ButtonProps) {
  const base = "inline-flex items-center justify-center font-medium tracking-[0.2em] uppercase transition-all duration-300";
  const sizes: Record<string, string> = {
    sm: 'px-5 py-2.5 text-[10px]',
    md: 'px-7 py-3.5 text-[11px]',
    lg: 'px-10 py-5 text-[12px]',
  };
  const variants: Record<string, string> = {
    primary: 'bg-accent text-black hover:bg-off-white',
    outline: 'border border-accent text-accent hover:bg-accent hover:text-black',
    ghost: 'text-accent hover:text-off-white',
  };

  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={cls} data-magnetic="true"
            style={{ fontFamily: 'var(--font-body)' }}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={cls} onClick={onClick} data-magnetic="true"
            style={{ fontFamily: 'var(--font-body)' }}>
      {children}
    </button>
  );
}

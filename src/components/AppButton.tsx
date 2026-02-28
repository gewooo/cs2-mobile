interface AppButtonProps {
  title: string;
  onPress?: () => void;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: 'primary' | 'secondary';
  size?: 'small' | 'medium' | 'large';
  fullWidth?: boolean;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
}

export default function AppButton({
  title,
  onPress,
  onClick,
  disabled = false,
  loading = false,
  variant = 'primary',
  size = 'medium',
  fullWidth = false,
  type = 'button',
  className = '',
}: AppButtonProps) {
  const handleClick = () => {
    if (!disabled && !loading) {
      onPress?.();
      onClick?.();
    }
  };

  // Size classes
  const sizeClasses = {
    small: 'h-button-small px-4 text-label',
    medium: 'h-button py-3 px-6 text-body1',
    large: 'h-button-large px-8 text-body1',
  };

  // Variant classes
  const variantClasses = {
    primary: `bg-primary text-white border-2 border-primary 
      hover:bg-primary-dark hover:border-primary-dark hover:shadow-button
      focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
      active:translate-y-0.5 active:shadow-sm`,
    secondary: `bg-transparent text-primary border-2 border-primary
      hover:bg-input-fill hover:shadow-button
      focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
      active:translate-y-0.5 active:shadow-sm`,
  };

  const disabledClasses = disabled ? 'opacity-60 cursor-not-allowed' : '';
  const widthClasses = fullWidth ? 'w-full' : '';

  return (
    <button
      type={type}
      onClick={handleClick}
      disabled={disabled || loading}
      className={`
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        ${disabledClasses}
        ${widthClasses}
        font-inter font-600 rounded-default shadow-sm
        transition-all duration-normal ease-in-out
        flex items-center justify-center gap-2
        ${className}
      `}
    >
      {loading && (
        <svg
          className="animate-spin h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      <span>{title}</span>
    </button>
  );
}

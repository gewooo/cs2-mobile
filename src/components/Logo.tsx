import logoIcon from '../assets/logo-icon.svg';
import logoIconWhite from '../assets/logo-icon-white.svg';
import logoIconWhiteOutline from '../assets/logo-icon-white-outline.svg';
import logoIconBlueOutline from '../assets/logo-icon-blue-outline.svg';
import logoIconGradient from '../assets/logo-icon-gradient.svg';
import logoFull from '../assets/logo-full.svg';
import logoFullWhite from '../assets/logo-full-white.svg';

export type LogoVariant = 'icon' | 'full';
export type LogoColor = 'blue' | 'white' | 'white-outline' | 'blue-outline' | 'gradient';

interface LogoProps {
  variant?: LogoVariant;
  color?: LogoColor;
  size?: number | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  withBackground?: boolean; // Blue rounded rectangle background with white logo
}

const sizeMap = {
  sm: 24,
  md: 32,
  lg: 48,
  xl: 64,
};

export function Logo({ 
  variant = 'icon', 
  color = 'blue', 
  size = 'md',
  className = '',
  withBackground = false,
}: LogoProps) {
  const pixelSize = typeof size === 'number' ? size : sizeMap[size];
  
  // If withBackground is true, render the icon in a blue rounded rectangle
  if (withBackground) {
    const padding = pixelSize * 0.2;
    const iconSize = pixelSize * 0.65;
    const borderRadius = pixelSize * 0.2;
    
    return (
      <div 
        className={`inline-flex items-center justify-center ${className}`}
        style={{ 
          width: pixelSize, 
          height: pixelSize, 
          backgroundColor: '#2A78FF',
          borderRadius: borderRadius,
          padding: padding,
        }}
      >
        <img 
          src={logoIconWhite} 
          alt="CitiSense" 
          style={{ width: iconSize, height: iconSize }}
        />
      </div>
    );
  }

  // Regular logo rendering
  const getIconSrc = () => {
    switch (color) {
      case 'white-outline': return logoIconWhiteOutline;
      case 'blue-outline': return logoIconBlueOutline;
      case 'gradient': return logoIconGradient;
      case 'white': return logoIconWhite;
      default: return logoIcon;
    }
  };
  
  const logoSrc = variant === 'icon' 
    ? getIconSrc()
    : (color === 'white' ? logoFullWhite : logoFull);

  const aspectRatio = variant === 'icon' ? 1 : 277 / 47;
  const width = variant === 'icon' ? pixelSize : pixelSize * aspectRatio;
  const height = pixelSize;

  return (
    <img 
      src={logoSrc} 
      alt="CitiSense" 
      className={className}
      style={{ width, height }}
    />
  );
}

export default Logo;

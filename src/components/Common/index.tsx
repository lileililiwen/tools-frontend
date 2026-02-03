import React from 'react';
import * as LucideIcons from 'lucide-react';
import { IconsConfig } from '@/types';

interface IconProps {
  name: string;
  size?: number;
  color?: string;
  className?: string;
  iconsConfig?: IconsConfig;
}

const defaultIconsConfig: IconsConfig = {
  iconLibrary: 'lucide-react',
  iconMap: {
    code: 'Code',
    'code-square': 'CodeSquare',
    braces: 'Braces',
    database: 'Database',
    shuffle: 'Shuffle',
    link: 'Link',
    shield: 'Shield',
    lock: 'Lock',
    zap: 'Zap',
    list: 'List',
    hash: 'Hash',
    palette: 'Palette',
    globe: 'Globe',
    heart: 'Heart',
    settings: 'Settings',
    mail: 'Mail',
    calculator: 'Calculator',
    'trending-up': 'TrendingUp',
    info: 'Info',
    smile: 'Smile',
  },
  fallbackIcon: 'Wrench',
};

export function Icon({
  name,
  size = 24,
  color,
  className = '',
  iconsConfig = defaultIconsConfig,
}: IconProps) {
  const iconName = iconsConfig.iconMap[name] || iconsConfig.fallbackIcon;
  const IconComponent = LucideIcons[iconName as keyof typeof LucideIcons] as React.ComponentType<any>;

  if (!IconComponent) {
    const FallbackIcon = LucideIcons[iconsConfig.fallbackIcon as keyof typeof LucideIcons] as React.ComponentType<any>;
    return (
      <FallbackIcon
        size={size}
        color={color}
        className={className}
      />
    );
  }

  return (
    <IconComponent
      size={size}
      color={color}
      className={className}
    />
  );
}

export function LoadingSpinner({ message = 'Processing...' }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="relative w-16 h-16 mb-4">
        <div className="absolute inset-0 border-4 border-apple-200 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-apple-blue border-t-transparent rounded-full animate-spin"></div>
      </div>
      <p className="text-apple-700 text-center font-medium">
        {message}
        <br />
        <span className="text-sm text-apple-muted">(This may take a moment if cold start...)</span>
      </p>
    </div>
  );
}

interface ErrorAlertProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorAlert({ message, onRetry }: ErrorAlertProps) {
  return (
    <div className="card-apple bg-red-50/50 border border-red-200/50 p-4 mb-4">
      <div className="flex items-start">
        <LucideIcons.AlertCircle className="h-5 w-5 text-red-500 mt-0.5 mr-3 flex-shrink-0" />
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-red-900">Error</h3>
          <p className="mt-1 text-sm text-red-800">{message}</p>
          {onRetry && (
            <button
              onClick={onRetry}
              className="mt-3 inline-flex items-center px-3 py-1.5 text-sm font-medium text-red-700 bg-red-100/60 hover:bg-red-100 rounded-apple transition-colors"
            >
              <LucideIcons.RefreshCw className="w-4 h-4 mr-1" />
              Try Again
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

interface SuccessToastProps {
  message: string;
  duration?: number;
  onClose?: () => void;
}

export function SuccessToast({ message, duration = 3000, onClose }: SuccessToastProps) {
  const [isVisible, setIsVisible] = React.useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      onClose?.();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 right-4 card-apple bg-green-50/50 border border-green-200/50 p-4 shadow-apple-lg animate-fade-in-out">
      <div className="flex items-center">
        <LucideIcons.CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
        <p className="text-sm font-medium text-green-800">{message}</p>
        <button
          onClick={() => setIsVisible(false)}
          className="ml-3 text-green-500 hover:text-green-600 transition-colors"
        >
          <LucideIcons.X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

interface InfoBoxProps {
  title: string;
  children: React.ReactNode;
  variant?: 'info' | 'warning' | 'success';
}

export function InfoBox({ title, children, variant = 'info' }: InfoBoxProps) {
  const variants = {
    info: 'card-apple bg-apple-blue/5 border-apple-blue/20',
    warning: 'card-apple bg-yellow-50/50 border-yellow-200/50',
    success: 'card-apple bg-green-50/50 border-green-200/50',
  } as const;

  const textVariants = {
    info: 'text-apple-blue',
    warning: 'text-yellow-700',
    success: 'text-green-700',
  } as const;

  const icons = {
    info: LucideIcons.Info,
    warning: LucideIcons.AlertCircle,
    success: LucideIcons.CheckCircle,
  } as const;

  const IconComponent = icons[variant];

  return (
    <div className={`border p-4 ${variants[variant]}`}>
      <div className="flex">
        <IconComponent className={`h-5 w-5 mr-3 flex-shrink-0 ${textVariants[variant]}`} />
        <div className="flex-1">
          <h3 className="font-semibold text-apple-950">{title}</h3>
          <div className="mt-1 text-sm text-apple-800">{children}</div>
        </div>
      </div>
    </div>
  );
}

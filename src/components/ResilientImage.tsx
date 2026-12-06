import {useState} from 'react';
import {Sprout} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-sage-card text-forest-ink p-6 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-full bg-pure-white flex items-center justify-center mb-3">
          <Sprout className="w-6 h-6 text-forest-ink" aria-hidden="true" />
        </div>
        <span className="font-serif text-xl font-normal text-charcoal">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

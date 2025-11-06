"use client";

interface PokemonLoadingSpinnerProps {
  message?: string;
}

export function PokemonLoadingSpinner({ message = "Chargement..." }: PokemonLoadingSpinnerProps) {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <div className="relative w-24 h-24 mx-auto mb-4">
          <div className="absolute inset-0 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
          <div 
            className="absolute inset-0 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" 
            style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}
          ></div>
        </div>
        <p className="text-lg font-semibold text-foreground">{message}</p>
      </div>
    </div>
  );
}


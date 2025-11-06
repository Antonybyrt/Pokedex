"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export function PokemonNotFound() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <p className="text-xl font-semibold text-foreground mb-4">Pokémon non trouvé</p>
        <Link href="/">
          <Button>Retour à la liste</Button>
        </Link>
      </div>
    </div>
  );
}


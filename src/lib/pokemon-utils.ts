export function getTypeColor(typeName: string): string {
  const colors: Record<string, string> = {
    'Feu': 'from-orange-400 to-red-500',
    'Eau': 'from-blue-400 to-cyan-500',
    'Plante': 'from-green-400 to-emerald-500',
    'Électrik': 'from-yellow-400 to-amber-500',
    'Normal': 'from-gray-300 to-gray-400',
    'Combat': 'from-red-600 to-orange-600',
    'Vol': 'from-sky-300 to-blue-400',
    'Poison': 'from-purple-400 to-violet-500',
    'Sol': 'from-amber-600 to-yellow-700',
    'Roche': 'from-stone-400 to-stone-600',
    'Insecte': 'from-lime-400 to-green-500',
    'Spectre': 'from-purple-500 to-indigo-600',
    'Acier': 'from-slate-400 to-gray-500',
    'Glace': 'from-cyan-300 to-blue-400',
    'Dragon': 'from-indigo-500 to-purple-600',
    'Ténèbres': 'from-gray-700 to-gray-900',
    'Fée': 'from-pink-300 to-rose-400',
    'Psy': 'from-pink-400 to-purple-500',
  };
  return colors[typeName] || 'from-gray-200 to-gray-300';
}

export function formatPokemonStats(stats: {
  HP: number;
  speed: number;
  attack: number;
  defense: number;
  specialAttack: number;
  specialDefense: number;
  special_attack?: number;
  special_defense?: number;
}): Array<{ name: string; value: number; max: number }> {
  const statLabels: Record<string, string> = {
    HP: 'HP',
    attack: 'Attaque',
    defense: 'Défense',
    specialAttack: 'Att. Spé.',
    specialDefense: 'Déf. Spé.',
    speed: 'Vitesse',
  };

  return Object.entries(stats)
    .filter(([key]) => statLabels[key] !== undefined)
    .map(([key, value]) => ({
      name: statLabels[key],
      value: value as number,
      max: 255,
    }));
}

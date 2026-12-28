"use client";

import { useState } from "react";

// Ce composant utilise useState et un gestionnaire d'événement : il doit être un Client Component.
export default function Counter() {
  // useState<number> indique explicitement que count ne contient que des nombres.
  const [count, setCount] = useState<number>(0);

  // Le nom "increment" correspond au gestionnaire utilisé dans le JSX.
  // La mise à jour fonctionnelle évite une valeur obsolète lorsque plusieurs changements sont enchaînés.
  const increment = (): void => {
    setCount((currentCount) => currentCount + 1);
  };

  return (
    <div>
      <p>Nombre : {count}</p>
      <button type="button" onClick={increment}>
        Incrémenter
      </button>
    </div>
  );
}

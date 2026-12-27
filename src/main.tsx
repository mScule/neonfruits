import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import Game from "./App.tsx";
import GameProvider from "./game/game-provider.tsx";

const root = document.querySelector("#root")!;

createRoot(root).render(
  <StrictMode>
    <div className="pt-5 w-full flex flex-col gap-3 items-center">
      <h1 className="text-violet-200 font-neon drop-shadow-lg drop-shadow-violet-800 text-3xl">
        neon fruits
      </h1>

      <GameProvider
        schema={[
          [".", ".", ".", ".", ".", "."],

          [".", ".", ".", ".", ".", "."],

          [".", ".", ".", ".", ".", "."],

          [".", ".", ".", ".", ".", "."],

          [".", ".", ".", ".", ".", "."],

          [".", "c", "r", "c", "c", "."],

          [".", "a", "a", "r", "a", "."],

          [".", "b", "r", "b", "b", "."],
        ]}
      >
        <Game />
      </GameProvider>
    </div>
  </StrictMode>
);

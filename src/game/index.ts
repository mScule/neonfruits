import type { Action, Board, Message } from "../engine"
import type { PendingFlipMessage } from "./messages/pending-flip";

export const DEBUG_MODE = false;

export const MIN_MATCH_COUNT = 3;

export const TICK_RATE_MS = 250;

export const APPLE_SCORE = 100;
export const ORANGE_SCORE = 150;
export const BANANA_SCORE = 200;
export const CHERRY_SCORE = 300;

export type GameContent = "apple" | "orange" | "banana" | "cherry" | "rock";

type MessageRecord<T extends Message<string, unknown>> = {
  [M in T as M["key"]]: M["value"] | null;
}

export type GameContext = {
  moves: number;
  score: number;
  board: Board<GameContent>;
  actions: Action[];
  messages: MessageRecord<PendingFlipMessage>;
};

export type GameBoard = Board<GameContent>;

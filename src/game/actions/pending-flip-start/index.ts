import type { ActionImplementation, PayloadAction, Location } from "../../../engine";
import type { GameContext } from "../..";
import { MATCH_ALL_ACTION } from "../match-all";
import { PENDING_FLIP_END_ACTION } from "../pending-flip-end";
import { FLIP_ACTION, type FlipAction } from "../flip";

// Key

export const PENDING_FLIP_START_ACTION = "PENDING_FLIP_START";

// Definition

export type PendingFlipStartAction = PayloadAction<
  typeof PENDING_FLIP_START_ACTION,
  { from: Location; to: Location }
>;

// Implementation

export const pendingFlipStartAction: ActionImplementation<GameContext, PendingFlipStartAction> = (
  context: GameContext,
  action: PendingFlipStartAction
) => {
  const { payload } = action;
  const { from, to } = payload;

  // Set messages

  context.messages.PENDING_FLIP = {
    matches: false, // is set by Match All action
    flip: { from, to },
  }

  // Queue actions

  context.actions.push({ type: PENDING_FLIP_END_ACTION })
  context.actions.push({ type: MATCH_ALL_ACTION })
  context.actions.push({ type: FLIP_ACTION, payload: { from, to }} as FlipAction)
};

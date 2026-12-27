import type { ActionImplementation, PayloadAction } from "../../../engine";

import type { GameContext } from "../..";
import type { FlipAction } from "../flip";

// Key

export const PENDING_FLIP_END_ACTION = "PENDING_FLIP_END";

// Definition

export type PendingFlipEndAction = PayloadAction<typeof PENDING_FLIP_END_ACTION>;

// Implementation

export const pendingFlipEndAction: ActionImplementation<GameContext, PendingFlipEndAction> = (
  context: GameContext,
  _action: PendingFlipEndAction
) => {
  if (!context.messages["PENDING_FLIP"]) {
    return
  }

  if (!context.messages["PENDING_FLIP"].matches) {
    const { from, to } = context.messages["PENDING_FLIP"].flip
    context.actions.push({
      type: "FLIP",
      payload: { from: to, to: from }
    } as FlipAction)
  }

  context.messages["PENDING_FLIP"] = null
};

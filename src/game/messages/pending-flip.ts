import type { Location, Message } from "../../engine";

export type PendingFlipMessage = Message<
    "PENDING_FLIP",
    { flip: { from: Location; to: Location }; matches: boolean }
>;

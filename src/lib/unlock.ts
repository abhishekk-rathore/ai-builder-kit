const STATUS_URL =
  /^https?:\/\/(?:www\.)?(?:x|twitter)\.com\/ABHISHEKRA13452\/status\/\d+(?:\?.*)?$/i;

export function isLaunchPostUrl(value: string) {
  return STATUS_URL.test(value.trim());
}

export const UNLOCK_STORAGE_KEY = "bonus-pack-unlock";

export type UnlockState = {
  followed: boolean;
  postUrl: string;
  unlocked: boolean;
};

export function parseUnlockState(raw: string | null): UnlockState {
  if (!raw) return { followed: false, postUrl: "", unlocked: false };
  try {
    const parsed = JSON.parse(raw) as Partial<UnlockState>;
    const postUrl = typeof parsed.postUrl === "string" ? parsed.postUrl : "";
    const followed = Boolean(parsed.followed);
    return {
      followed,
      postUrl,
      unlocked: followed && isLaunchPostUrl(postUrl),
    };
  } catch {
    return { followed: false, postUrl: "", unlocked: false };
  }
}

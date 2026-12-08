import type { NewWish, Wish } from "../types";

export interface WishRepository {
  list(): Promise<Wish[]>;
  add(input: NewWish): Promise<Wish>;
  heart(id: string): Promise<Wish | null>;
}

export const WISH_LIMITS = { name: 40, message: 280 } as const;

export function validateWish(input: NewWish): Partial<Record<keyof NewWish, string>> {
  const errors: Partial<Record<keyof NewWish, string>> = {};
  const name = input.name.trim();
  const message = input.message.trim();
  if (!name) errors.name = "Please tell us your name.";
  else if (name.length > WISH_LIMITS.name) errors.name = `Keep it under ${WISH_LIMITS.name} characters.`;
  if (message.length < 3) errors.message = "Please write a little wish for the couple.";
  else if (message.length > WISH_LIMITS.message) errors.message = `Keep it under ${WISH_LIMITS.message} characters.`;
  return errors;
}

function createId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

function isWish(value: unknown): value is Wish {
  if (!value || typeof value !== "object") return false;
  const w = value as Record<string, unknown>;
  return typeof w.id === "string" && typeof w.name === "string" && typeof w.message === "string" && typeof w.createdAt === "string";
}

export class LocalStorageWishRepository implements WishRepository {
  constructor(private readonly key: string, private readonly seed: Wish[] = []) {}

  private read(): Wish[] {
    try {
      const raw = window.localStorage.getItem(this.key);
      if (!raw) return [...this.seed];
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [...this.seed];
      return parsed.filter(isWish).map((w) => ({ ...w, hearts: Number(w.hearts) || 0 }));
    } catch {
      return [...this.seed];
    }
  }

  private write(wishes: Wish[]) {
    try {
      window.localStorage.setItem(this.key, JSON.stringify(wishes));
    } catch {
    }
  }

  async list(): Promise<Wish[]> {
    return this.read().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async add(input: NewWish): Promise<Wish> {
    const wish: Wish = {
      id: createId(),
      name: input.name.trim(),
      message: input.message.trim(),
      createdAt: new Date().toISOString(),
      hearts: 0,
    };
    this.write([wish, ...this.read()]);
    return wish;
  }

  async heart(id: string): Promise<Wish | null> {
    const wishes = this.read();
    const wish = wishes.find((w) => w.id === id);
    if (!wish) return null;
    wish.hearts += 1;
    this.write(wishes);
    return wish;
  }
}

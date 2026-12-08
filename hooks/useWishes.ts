"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { seedWishes } from "@/lib/content";
import type { NewWish, Wish } from "@/lib/types";
import { LocalStorageWishRepository, type WishRepository } from "@/lib/wishes/repository";

const STORAGE_KEY = "ekta-arvind:wishes:v2";
const HEARTED_KEY = "ekta-arvind:hearted:v2";

export function useWishes(repository?: WishRepository) {
  const repo = useMemo(
    () => repository ?? new LocalStorageWishRepository(STORAGE_KEY, seedWishes),
    [repository],
  );
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [loading, setLoading] = useState(true);
  const [hearted, setHearted] = useState<Set<string>>(new Set());

  useEffect(() => {
    let alive = true;
    repo.list().then((list) => {
      if (!alive) return;
      setWishes(list);
      setLoading(false);
    });
    try {
      const raw = window.localStorage.getItem(HEARTED_KEY);
      if (raw) setHearted(new Set(JSON.parse(raw) as string[]));
    } catch {
    }
    return () => {
      alive = false;
    };
  }, [repo]);

  const addWish = useCallback(
    async (input: NewWish) => {
      const wish = await repo.add(input);
      setWishes((prev) => [wish, ...prev]);
      return wish;
    },
    [repo],
  );

  const heartWish = useCallback(
    async (id: string) => {
      if (hearted.has(id)) return;
      const next = new Set(hearted).add(id);
      setHearted(next);
      setWishes((prev) => prev.map((w) => (w.id === id ? { ...w, hearts: w.hearts + 1 } : w)));
      try {
        window.localStorage.setItem(HEARTED_KEY, JSON.stringify([...next]));
      } catch {
      }
      await repo.heart(id);
    },
    [hearted, repo],
  );

  return { wishes, loading, addWish, heartWish, hearted };
}

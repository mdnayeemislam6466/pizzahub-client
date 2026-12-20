"use client";
import { useEffect, useState, useCallback } from "react";
import toast from "react-hot-toast";
import { api } from "./client";
export function useApi(path) {
  const [data, setData] = useState(null), [loading, setLoading] = useState(true);
  const load = useCallback(() => { setLoading(true); return api(path).then(setData).catch((e) => toast.error(e.message)).finally(() => setLoading(false)); }, [path]);
  useEffect(() => { load(); }, [load]);
  return { data, loading, reload: load };
}
export const act = async (fn, ok, reload) => { try { await fn(); toast.success(ok); reload?.(); } catch (e) { toast.error(e.message); } };
export const Loader = () => <div className="py-16 text-center text-brand">🍕 Loading…</div>;

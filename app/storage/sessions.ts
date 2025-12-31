import AsyncStorage from "@react-native-async-storage/async-storage";
import { Session } from "../types/session";

const KEY = "DFM_SESSIONS";

export async function saveSession(session: Session) {
  const existing = await getSessions();
  const updated = [session, ...existing];
  await AsyncStorage.setItem(KEY, JSON.stringify(updated));
}

export async function getSessions(): Promise<Session[]> {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return [];
  return JSON.parse(raw);
}

import { useNavigate } from 'react-router-dom';
import { useData } from './store';
import { createSession, modeLabel } from './quiz';
import type { Mode, ThemeId } from '../types';

/** Démarre un nouveau challenge (en demandant confirmation si un autre est en cours). */
export function useStartSession() {
  const { active, saveActive, deviceId, deviceName } = useData();
  const nav = useNavigate();
  return (opts: { mode: Mode; theme?: ThemeId | null; count?: number; ids?: string[] }) => {
    if (
      active &&
      !window.confirm(
        `Un challenge « ${modeLabel[active.mode]} » est en cours (commencé sur ${active.deviceName}). Voulez-vous l'abandonner et en commencer un nouveau ?`
      )
    )
      return;
    const s = createSession({ ...opts, device: deviceId, deviceName });
    if (!s.questionIds.length) return;
    void saveActive(s);
    nav('/session');
  };
}

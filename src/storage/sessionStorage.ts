import AsyncStorage from '@react-native-async-storage/async-storage';

import { InterviewSession } from '../types/interview';

const STORAGE_KEY = 'interviewlens-pro-sessions';

export const getSavedSessions = async (): Promise<InterviewSession[]> => {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw) as InterviewSession[];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Failed to load sessions', error);
    return [];
  }
};

export const saveSession = async (session: InterviewSession): Promise<InterviewSession[]> => {
  const currentSessions = await getSavedSessions();
  const updatedSessions = [session, ...currentSessions];
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedSessions));
  return updatedSessions;
};

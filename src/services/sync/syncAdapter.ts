import { api } from '../../api/client';
import { UserProfile, CycleModelsResponse } from '../../types';
import { isSupabaseConfigured } from './supabaseClient';

export type SyncMode = 'local_express' | 'supabase_cloud';

export interface ISyncAdapter {
  getMode: () => SyncMode;
  getUserProfile: () => Promise<UserProfile>;
  saveUserProfile: (updates: Partial<UserProfile>) => Promise<UserProfile>;
  getCycleState: () => Promise<CycleModelsResponse>;
}

class GabaritoSyncAdapter implements ISyncAdapter {
  getMode(): SyncMode {
    return isSupabaseConfigured ? 'supabase_cloud' : 'local_express';
  }

  async getUserProfile(): Promise<UserProfile> {
    return api.getUser();
  }

  async saveUserProfile(updates: Partial<UserProfile>): Promise<UserProfile> {
    return api.updateUser(updates);
  }

  async getCycleState(): Promise<CycleModelsResponse> {
    return api.getCycleModels();
  }
}

export const syncAdapter = new GabaritoSyncAdapter();

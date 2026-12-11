import { isSupabaseConfigured } from '@/lib/supabase'
import { previewApi } from '@/lib/data/preview-repository'
import { remoteApi } from '@/lib/data/remote-repository'

export const dataMode = isSupabaseConfigured() ? 'supabase' : 'preview'

export const api = isSupabaseConfigured() ? remoteApi : previewApi

export function canUsePreviewAdmin() {
  return dataMode === 'preview' && import.meta.env.DEV
}

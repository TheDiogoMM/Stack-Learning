import { supabase } from '@/lib/supabase';

export type TrilhaRequestStatus = 'pending' | 'in_progress' | 'done' | 'failed';

export interface TrilhaRequestSource {
  type: 'url' | 'file';
  value: string;
  label?: string;
}

export interface TrilhaRequest {
  id: string;
  created_by: string;
  title: string;
  prompt: string;
  sources: TrilhaRequestSource[];
  status: TrilhaRequestStatus;
  track_id: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export async function listTrilhaRequests(): Promise<TrilhaRequest[]> {
  const { data, error } = await supabase
    .from('trilha_requests')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data ?? []) as TrilhaRequest[];
}

export async function uploadTrilhaSourceFile(requestId: string, file: File): Promise<string> {
  const path = `${requestId}/${file.name}`;
  const { error } = await supabase.storage.from('trilha-sources').upload(path, file, { upsert: false });
  if (error) throw error;
  return path;
}

export async function createTrilhaRequest(input: {
  id: string;
  userId: string;
  title: string;
  prompt: string;
  sources: TrilhaRequestSource[];
}): Promise<void> {
  const { error } = await supabase.from('trilha_requests').insert({
    id: input.id,
    created_by: input.userId,
    title: input.title,
    prompt: input.prompt,
    sources: input.sources,
    status: 'pending',
  });
  if (error) throw error;
}

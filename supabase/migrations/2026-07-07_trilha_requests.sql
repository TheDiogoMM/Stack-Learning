-- Trilha requests: fila de pedidos de trilhas novas, criados pelo formulário
-- "Criar nova trilha" (admin-only) e processados manualmente via Claude Code.

CREATE TABLE IF NOT EXISTS trilha_requests (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_by  UUID REFERENCES auth.users(id) NOT NULL,
  title       TEXT NOT NULL,
  prompt      TEXT NOT NULL,
  sources     JSONB NOT NULL DEFAULT '[]',
  status      TEXT NOT NULL DEFAULT 'pending'
              CHECK (status IN ('pending', 'in_progress', 'done', 'failed')),
  track_id    TEXT,
  notes       TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE trilha_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "só admin" ON trilha_requests;
CREATE POLICY "só admin" ON trilha_requests
  FOR ALL USING (auth.jwt() ->> 'email' = 'diogomenezesteo@gmail.com');

-- Bucket de Storage para os arquivos anexados aos pedidos (MD/PDF)
INSERT INTO storage.buckets (id, name, public)
VALUES ('trilha-sources', 'trilha-sources', false)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "só admin lê trilha-sources" ON storage.objects;
CREATE POLICY "só admin lê trilha-sources" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'trilha-sources'
    AND auth.jwt() ->> 'email' = 'diogomenezesteo@gmail.com'
  );

DROP POLICY IF EXISTS "só admin envia trilha-sources" ON storage.objects;
CREATE POLICY "só admin envia trilha-sources" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'trilha-sources'
    AND auth.jwt() ->> 'email' = 'diogomenezesteo@gmail.com'
  );

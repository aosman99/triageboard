CREATE TABLE tickets (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'open'
    CHECK (status IN ('open', 'in_progress', 'done')),
  priority TEXT
    CHECK (priority IN ('low', 'medium', 'high')),
  ai_suggested_priority TEXT
    CHECK (ai_suggested_priority IN ('low', 'medium', 'high')),
  approved BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
import React, { useMemo, useState } from 'react';
import { PLAYGROUND_SAMPLES } from 'samples';

export default function App(): JSX.Element {
  const [activeSampleId, setActiveSampleId] = useState<string>(PLAYGROUND_SAMPLES[0]?.id || '');

  const activeSample = useMemo(() => {
    return PLAYGROUND_SAMPLES.find((sample) => sample.id === activeSampleId) || PLAYGROUND_SAMPLES[0];
  }, [activeSampleId]);

  if (!activeSample) {
    return <div style={{ padding: 20 }}>No samples are registered.</div>;
  }

  const ActiveSampleComponent = activeSample.component;

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', background: '#f1f5f9' }}>
      <header
        style={{
          height: 52,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '0 16px',
          borderBottom: '1px solid #cbd5e1',
          background: '#0f172a',
        }}
      >
        <strong style={{ color: '#f8fafc', fontSize: 14 }}>MH Framework v0.2 Playground</strong>

        {PLAYGROUND_SAMPLES.map((sample) => {
          const active = sample.id === activeSample.id;
          return (
            <button
              key={sample.id}
              onClick={() => setActiveSampleId(sample.id)}
              title={sample.description}
              style={{
                height: 28,
                padding: '0 10px',
                borderRadius: 6,
                border: active ? '1px solid #38bdf8' : '1px solid #334155',
                background: active ? '#1e293b' : 'transparent',
                color: active ? '#e2e8f0' : '#94a3b8',
                cursor: 'pointer',
                fontSize: 12,
              }}
            >
              {sample.label}
            </button>
          );
        })}
      </header>

      <main style={{ flex: 1, minHeight: 0 }}>
        <ActiveSampleComponent />
      </main>
    </div>
  );
}

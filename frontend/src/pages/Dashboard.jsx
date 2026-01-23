import React, { useMemo, useRef, useState } from 'react';
import { analyzeProjectIdea, mentorStreamUrl } from '../services/api';

const defaultForm = {
  title: '',
  description: '',
  team_size: 3,
  timebox_hours: 24,
  skillsText: 'react,python',
  constraints: '',
};

export default function Dashboard() {
  const [form, setForm] = useState(defaultForm);
  const [loading, setLoading] = useState(false);
  const [liveState, setLiveState] = useState(null);
  const [events, setEvents] = useState([]);
  const [artifacts, setArtifacts] = useState({});
  const esRef = useRef(null);

  const skills = useMemo(
    () => form.skillsText.split(',').map((s) => s.trim()).filter(Boolean),
    [form.skillsText]
  );

  const resetOutputs = () => {
    setEvents([]);
    setArtifacts({});
    setLiveState(null);
  };

  const stopStream = () => {
    if (esRef.current) {
      esRef.current.close();
      esRef.current = null;
    }
  };

  const startStream = () => {
    resetOutputs();
    stopStream();

    const url = mentorStreamUrl({
      title: form.title,
      description: form.description,
      team_size: Number(form.team_size),
      timebox_hours: Number(form.timebox_hours),
      skills,
      constraints: form.constraints,
    });

    const es = new EventSource(url);
    esRef.current = es;

    const onAny = (evtName) => (e) => {
      try {
        const payload = JSON.parse(e.data);
        setEvents((prev) => [...prev, { t: Date.now(), type: evtName, payload }]);
        if (evtName === 'state') setLiveState(payload);
        if (evtName === 'output') {
          setArtifacts((prev) => ({ ...prev, [payload.artifact]: payload.data }));
        }
      } catch {
        setEvents((prev) => [...prev, { t: Date.now(), type: evtName, payload: e.data }]);
      }
    };

    es.addEventListener('meta', onAny('meta'));
    es.addEventListener('state', onAny('state'));
    es.addEventListener('output', onAny('output'));
    es.addEventListener('done', () => {
      stopStream();
      setLoading(false);
    });
    es.addEventListener('error', () => {
      stopStream();
      setLoading(false);
    });
  };

  const handleAnalyzeOnce = async (e) => {
    e.preventDefault();
    stopStream();
    resetOutputs();
    setLoading(true);
    try {
      const data = await analyzeProjectIdea({
        title: form.title,
        description: form.description,
        team_size: Number(form.team_size),
        timebox_hours: Number(form.timebox_hours),
        skills,
        constraints: form.constraints,
      });
      setArtifacts({ final: data.result });
    } finally {
      setLoading(false);
    }
  };

  const handleStream = async (e) => {
    e.preventDefault();
    setLoading(true);
    startStream();
  };

  return (
    <div style={{ padding: 32, fontFamily: 'sans-serif', maxWidth: 1100, margin: '0 auto' }}>
      <h1 style={{ marginBottom: 8 }}>Smart Hackathon Mentor Agent</h1>
      <p style={{ marginTop: 0, opacity: 0.8 }}>
        Enter an idea → watch live states → get MVP, architecture, plan, and pitch.
      </p>

      <form style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }} onSubmit={handleStream}>
        <div style={{ gridColumn: '1 / span 2' }}>
          <input
            value={form.title}
            placeholder="Project title"
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            style={{ width: '100%', padding: 10 }}
          />
        </div>
        <div style={{ gridColumn: '1 / span 2' }}>
          <textarea
            value={form.description}
            placeholder="Describe your idea (who is it for, what does it do, what makes it unique?)"
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            style={{ width: '100%', padding: 10, minHeight: 110 }}
          />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, opacity: 0.8 }}>Team size</label>
          <input
            type="number"
            value={form.team_size}
            onChange={(e) => setForm((f) => ({ ...f, team_size: e.target.value }))}
            style={{ width: '100%', padding: 10 }}
          />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, opacity: 0.8 }}>Timebox (hours)</label>
          <input
            type="number"
            value={form.timebox_hours}
            onChange={(e) => setForm((f) => ({ ...f, timebox_hours: e.target.value }))}
            style={{ width: '100%', padding: 10 }}
          />
        </div>
        <div style={{ gridColumn: '1 / span 2' }}>
          <label style={{ display: 'block', fontSize: 12, opacity: 0.8 }}>Skills (comma-separated)</label>
          <input
            value={form.skillsText}
            onChange={(e) => setForm((f) => ({ ...f, skillsText: e.target.value }))}
            style={{ width: '100%', padding: 10 }}
          />
        </div>
        <div style={{ gridColumn: '1 / span 2' }}>
          <label style={{ display: 'block', fontSize: 12, opacity: 0.8 }}>Constraints (optional)</label>
          <input
            value={form.constraints}
            onChange={(e) => setForm((f) => ({ ...f, constraints: e.target.value }))}
            style={{ width: '100%', padding: 10 }}
          />
        </div>

        <div style={{ display: 'flex', gap: 10, gridColumn: '1 / span 2' }}>
          <button type="submit" disabled={loading} style={{ padding: '10px 14px' }}>
            {loading ? 'Streaming…' : 'Stream mentorship (SSE)'}
          </button>
          <button onClick={handleAnalyzeOnce} disabled={loading} style={{ padding: '10px 14px' }}>
            Analyze once (JSON)
          </button>
          <button type="button" onClick={stopStream} style={{ padding: '10px 14px' }}>
            Stop
          </button>
        </div>
      </form>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 18 }}>
        <div style={{ border: '1px solid #ddd', borderRadius: 8, padding: 12 }}>
          <h3 style={{ marginTop: 0 }}>Agent state</h3>
          {liveState ? (
            <>
              <div><strong>State:</strong> {liveState.state}</div>
              <div style={{ marginTop: 6, opacity: 0.85 }}>{liveState.message}</div>
            </>
          ) : (
            <div style={{ opacity: 0.7 }}>No state yet.</div>
          )}
        </div>

        <div style={{ border: '1px solid #ddd', borderRadius: 8, padding: 12 }}>
          <h3 style={{ marginTop: 0 }}>Artifacts</h3>
          <div style={{ fontSize: 12, opacity: 0.75 }}>
            {Object.keys(artifacts).length ? Object.keys(artifacts).join(', ') : 'None yet.'}
          </div>
        </div>

        <div style={{ border: '1px solid #ddd', borderRadius: 8, padding: 12, gridColumn: '1 / span 2' }}>
          <h3 style={{ marginTop: 0 }}>Output (latest)</h3>
          <pre style={{ whiteSpace: 'pre-wrap', margin: 0 }}>
            {JSON.stringify(artifacts.final || artifacts, null, 2)}
          </pre>
        </div>

        <div style={{ border: '1px solid #ddd', borderRadius: 8, padding: 12, gridColumn: '1 / span 2' }}>
          <h3 style={{ marginTop: 0 }}>Event log</h3>
          <div style={{ maxHeight: 260, overflow: 'auto', fontFamily: 'monospace', fontSize: 12 }}>
            {events.map((ev, idx) => (
              <div key={idx} style={{ padding: '6px 0', borderBottom: '1px solid #f1f1f1' }}>
                <strong>{ev.type}</strong> {typeof ev.payload === 'string' ? ev.payload : JSON.stringify(ev.payload)}
              </div>
            ))}
            {!events.length && <div style={{ opacity: 0.7 }}>No events yet.</div>}
          </div>
        </div>
      </div>
    </div>
  );
}


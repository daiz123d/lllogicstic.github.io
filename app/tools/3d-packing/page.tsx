import { PackingWorkspace } from '@/components/packing/packing-workspace';

export default function PackingPage() {
  return <main className="app-shell">
    <a href="/" style={{ display: 'inline-block', marginBottom: 12, color: '#55d9ff' }}>← Trang chủ KLD</a>
    <PackingWorkspace />
  </main>;
}

import GlassCard from '@/components/GlassCard'
import { getJobs } from '@/utils/jobs'

export default function JobDetail({ params }) {
  const jobs = getJobs()
  const job = jobs.find(j => j.id === params.id)
  if (!job) return <div style={{ color: '#ffb4b4' }}>Job not found</div>

  return (
    <section>
      <GlassCard>
        <h2>{job.title}</h2>
        <div style={{ color: '#9aa0a6', marginBottom: 12 }}>{job.company} • {job.location} • {job.type}</div>
        <div style={{ whiteSpace: 'pre-wrap' }}>{job.description}</div>
        <div style={{ marginTop: 16 }}>
          <button className="glass" style={{ padding: '0.6rem 0.9rem' }}>Apply</button>
        </div>
      </GlassCard>
    </section>
  )
}
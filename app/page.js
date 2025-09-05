import Hero from '@/components/Hero'
import GlassCard from '@/components/GlassCard'
import JobCard from '@/components/JobCard'
import { getJobs } from '@/utils/jobs'

export default function HomePage() {
  const jobs = getJobs()
  const featured = jobs.slice(0, 3)

  return (
    <section>
      <Hero />

      <div style={{ marginTop: 16 }} className="grid">
        <div className="col-8">
          <GlassCard>
            <h3>Featured Roles</h3>
            <div style={{ display: 'grid', gap: 12, marginTop: 12 }}>
              {featured.map(j => <JobCard key={j.id} job={j} />)}
            </div>
          </GlassCard>

          <GlassCard style={{ marginTop: 12 }}>
            <h3>All Jobs</h3>
            <div style={{ marginTop: 12 }}>
              {jobs.map(j => <JobCard key={j.id} job={j} />)}
            </div>
          </GlassCard>
        </div>

        <div className="col-4">
          <GlassCard>
            <h3>Categories</h3>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
              <span className="glass" style={{ padding: '0.35rem 0.6rem' }}>Tech</span>
              <span className="glass" style={{ padding: '0.35rem 0.6rem' }}>Design</span>
              <span className="glass" style={{ padding: '0.35rem 0.6rem' }}>Finance</span>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  )
}
import JobCard from '@/components/JobCard'
import GlassCard from '@/components/GlassCard'
import { getJobs } from '@/utils/jobs'

export default function JobsPage() {
  const jobs = getJobs()
  return (
    <section>
      <GlassCard>
        <h2>Jobs</h2>
        <div style={{ marginTop: 12 }}>
          {jobs.map(j => <JobCard key={j.id} job={j} showExcerpt />)}
        </div>
      </GlassCard>
    </section>
  )
}

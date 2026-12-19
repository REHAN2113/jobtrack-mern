import './Dashboard.css'

const stats = [
  { label: 'Total Applications', value: 0 },
  { label: 'Applied', value: 0 },
  { label: 'Interview', value: 0 },
  { label: 'Offer', value: 0 },
  { label: 'Rejected', value: 0 },
]

function Dashboard() {
  return (
    <main className="dashboard">
      <h1 className="dashboard__title">Dashboard</h1>

      <section className="dashboard__grid">
        {stats.map((stat) => (
          <article className="dashboard-card" key={stat.label}>
            <h2 className="dashboard-card__label">
              {stat.label}
            </h2>

            <p className="dashboard-card__value">
              {stat.value}
            </p>
          </article>
        ))}
      </section>
    </main>
  )
}

export default Dashboard
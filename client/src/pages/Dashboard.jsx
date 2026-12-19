import './Dashboard.css'

function Dashboard({ applications }) {

  const stats = [
    {
      label: 'Total Applications',
      value: applications.length
    },
    {
      label: 'Applied',
      value: applications.filter(
        app => app.status === 'Applied'
      ).length
    },
    {
      label: 'Interview',
      value: applications.filter(
        app => app.status === 'Interview'
      ).length
    },
    {
      label: 'Offer',
      value: applications.filter(
        app => app.status === 'Offer'
      ).length
    },
    {
      label: 'Rejected',
      value: applications.filter(
        app => app.status === 'Rejected'
      ).length
    }
  ]

  return (
    <main className="dashboard">

      <h1 className="dashboard__title">
        Dashboard
      </h1>

      <section className="dashboard__grid">

        {stats.map(stat => (
          <article
            className="dashboard-card"
            key={stat.label}
          >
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
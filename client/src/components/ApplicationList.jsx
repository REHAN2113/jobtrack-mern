import './ApplicationList.css'

function ApplicationList({ applications }) {

  return (
    <section className="application-list">

      <h2 className="application-list__title">
        Applications
      </h2>

      <div className="application-list__table-wrapper">

        <table className="application-list__table">

          <thead>
            <tr>
              <th>Company Name</th>
              <th>Job Role</th>
              <th>Application Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {applications.length === 0 ? (

              <tr>
                <td colSpan="4">
                  No applications yet.
                </td>
              </tr>

            ) : (

              applications.map(app => (

                <tr key={app.id}>
                  <td>{app.companyName}</td>
                  <td>{app.jobRole}</td>
                  <td>{app.applicationDate}</td>
                  <td>{app.status}</td>
                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </section>
  )
}

export default ApplicationList
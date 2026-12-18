export default function About() {
  return (
    <>
      <h2 className="mb-4">About</h2>
      <div className="card shadow-sm">
        <div className="card-body">
          <p>
            <strong>Daily Learning Tracker</strong> is a small React app for logging
            what you learn each day.
          </p>
          <p className="mb-0">
            It exists as a playground for practising <strong>GitHub Actions</strong>:
            lint, test, build and deploy pipelines. Data is stored in your browser
            only (localStorage).
          </p>
        </div>
      </div>
    </>
  )
}

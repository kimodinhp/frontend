import { HealthStatus } from './health-status'

export default function HomePage() {
  return (
    <main>
      <h1>TestSDD</h1>
      <p>
        Backend status: <HealthStatus />
      </p>
    </main>
  )
}

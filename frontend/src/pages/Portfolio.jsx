import { Link } from 'react-router-dom'

const sectors = [
  { key: 'automobile', name: 'Automobile' },
  { key: 'banking', name: 'Banking' },
  { key: 'finance', name: 'Finance' },
  { key: 'hospitality', name: 'Hospitality' },
  { key: 'it', name: 'IT' },
  { key: 'companies', name: 'Companies' }
]

export default function Portfolio() {
  return (
    <section className="animate-in">
      <h2>Select a Sector</h2>
      <div className="grid">
        {sectors.map(s => (
          <Link className="tile card glass hover-float" key={s.key} to={`/portfolio/${s.key}`}>
            <div className="tile-title">{s.name}</div>
          </Link>
        ))}
      </div>
    </section>
  )
}

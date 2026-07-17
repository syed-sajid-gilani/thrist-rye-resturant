import { useState } from 'react'
import { menu, courses } from '../data/menu.js'
import Reveal from '../components/Reveal.jsx'

export default function Menu() {
  const [active, setActive] = useState('All')
  const visibleCourses = active === 'All' ? courses.slice(1) : [active]

  return (
    <section className="section section-light">
      <div className="wrap">
        <Reveal className="section-head centered">
          <span className="eyebrow">The Menu</span>
          <h2>Tonight, By Course</h2>
          <p>Dishes marked GF or V are gluten-free or vegetarian. Ask your server about substitutions.</p>
        </Reveal>

        <div className="filter-row">
          {courses.map((c) => (
            <button key={c} className={`filter-chip ${active === c ? 'active' : ''}`} onClick={() => setActive(c)}>
              {c}
            </button>
          ))}
        </div>

        <div className="menu-list">
          {visibleCourses.map((course) => {
            const items = menu.filter((d) => d.course === course)
            if (items.length === 0) return null
            return (
              <Reveal key={course} className="menu-list-course">
                <div className="ornament"><span>&#10022;</span></div>
                <h3>{course}</h3>
                {items.map((d) => (
                  <div key={d.id}>
                    <div className="menu-row">
                      <span className="mr-name">
                        {d.name}
                        {d.signature && <span className="plate-tag" style={{ marginLeft: 10, marginBottom: 0 }}>Chef's Pick</span>}
                      </span>
                      <span className="mr-leader" />
                      <span className="mr-price">${d.price}</span>
                    </div>
                    <p style={{ marginTop: -8, marginBottom: 14, fontSize: '0.88rem' }}>
                      {d.description} {d.tags?.length > 0 && <em>&nbsp;({d.tags.join(', ')})</em>}
                    </p>
                  </div>
                ))}
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

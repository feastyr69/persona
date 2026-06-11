import { useState } from 'react'
import './App.css'

function App() {
  const [activeMenuIndex, setActiveMenuIndex] = useState<number>(0)

  const menu = [
    {
      name: 'About',
      sub: "WHO I AM",
      slug: 'about'
    },
    {
      name: 'Projects',
      sub: "CRAFTED WORKS",
      slug: 'projects'
    },
    {
      name: 'Skills',
      sub: "ARCANA MASTERY",
      slug: 'skills'
    },
    {
      name: 'Experience',
      sub: "BATTLE RECORD",
      slug: 'experience'
    },
    {
      name: 'Contact',
      sub: "SEND A SIGNAL",
      slug: 'contact'
    },
    {
      name: 'Resume',
      sub: "FULL DOSSIER",
      slug: 'resume'
    }
  ]

  return (
    <>
      <nav className='bg-white w-1/2 h-screen'>
        <ul>
          {menu.map((item, index) => (
            <li key={index}>
              <a
                href={`#${item.slug}`}
                className={`menu-item ${index === activeMenuIndex ? 'active' : ''}`}
                id={`menu-${item.slug}`}
              >
                <span className="menu-item-red-splash" aria-hidden="true"></span>
                <span className="menu-item-text">{item.name}</span>
                <span className="menu-item-subtitle">{item.sub}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}

export default App

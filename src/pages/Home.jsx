import { useEffect } from 'react';
import { Outlet } from 'react-router-dom'

export default function Home() {
  useEffect(() => {
    document.title = "CineApp";
  }, [])

  return (
    <div>
      <div className="hero">
        <h1>Welcome to CineApp</h1>
        <p>Discover the most popular movies and series</p>
      </div>
      <Outlet />
    </div>
  )
}

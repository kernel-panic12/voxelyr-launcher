import { useState } from 'react'

export default function App() {
  const [version, setVersion] = useState('1.21.11')
  const [page, setPage] = useState('Главная')

  return (
    <div className="app">
      <aside className="sidebar">
        <h1>VOXELYR</h1>
        <p>MINECRAFT LAUNCHER</p>

        {['Главная', 'Версии', 'Настройки', 'Моды'].map(item => (
          <button key={item} onClick={() => setPage(item)}>
            {item}
          </button>
        ))}
      </aside>

      <main>
        <h2>{page}</h2>
        <p>Добро пожаловать в Voxelyr Launcher</p>

        <section>
          <h3>Выбор версии Minecraft</h3>
          <select value={version} onChange={e => setVersion(e.target.value)}>
            <option>1.21.11</option>
            <option>1.21.10</option>
            <option>1.20.4</option>
            <option>1.8.9</option>
          </select>

          <button onClick={() => alert('Скоро запуск Minecraft!')}>
            ИГРАТЬ
          </button>
        </section>

        <footer>VOXELYR LAUNCHER · 0.5.1</footer>
      </main>
    </div>
  )
}
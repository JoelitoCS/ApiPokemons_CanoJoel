import { useState, useEffect } from 'react'
import './App.css'
import { Card } from './components/Card'
import { mapearPokemonsConAwait, mapearPokemonsConPromiseAll, mapearPokemonsConThen } from './components/Functions'

function App() {
  const [pokemons, setPokemons] = useState([]);
  const [time, setTime]= useState();
  const [timePromiseAll, setTimePromiseAll]= useState();
  const [timeThen, setTimeThen]= useState();

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900'>
      <div className='pt-12 pb-8'>
        <h1 className='text-5xl font-black text-center mb-2 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent'>
          Pokémon Cards
        </h1>
        <h3 className='text-lg font-semibold text-center text-slate-300 mb-12 uppercase tracking-wider'>
          UF4: Exercici 2
        </h3>

        <div className='flex flex-wrap gap-4 justify-center items-center mb-12 px-4'>
          <button onClick={() => mapearPokemonsConAwait(setPokemons, setTime)} className='px-6 py-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-600 to-cyan-700 text-white shadow-lg hover:shadow-2xl hover:from-cyan-500 hover:to-cyan-600 hover:scale-105 active:scale-95 transition-all duration-300 focus:ring-4 focus:ring-cyan-400 flex flex-col items-center gap-1 min-w-[180px]'>
            <strong>Exercici 2.1</strong>
            <span className='text-xs font-medium opacity-80'>TIEMPO: {time} milisegundos</span>
          </button>

          <button onClick={() => mapearPokemonsConThen(setPokemons, setTimeThen)} className='px-6 py-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg hover:shadow-2xl hover:from-blue-500 hover:to-blue-600 hover:scale-105 active:scale-95 transition-all duration-300 focus:ring-4 focus:ring-blue-400 flex flex-col items-center gap-1 min-w-[180px]'>
            <strong>Exercici 2.2</strong>
            <span className='text-xs font-medium opacity-80'>TIEMPO: {timeThen} milisegundos</span>
          </button>

          <button onClick={() => mapearPokemonsConPromiseAll(setPokemons, setTimePromiseAll)} className='px-6 py-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-purple-600 to-purple-700 text-white shadow-lg hover:shadow-2xl hover:from-purple-500 hover:to-purple-600 hover:scale-105 active:scale-95 transition-all duration-300 focus:ring-4 focus:ring-purple-400 flex flex-col items-center gap-1 min-w-[180px]'>
            <strong>Exercici 2.3</strong>
            <span className='text-xs font-medium opacity-80'>TIEMPO: {timePromiseAll} milisegundos</span>
          </button>
        </div>
        
        <div className='flex flex-wrap gap-8 justify-center items-start px-8'>
          {pokemons.map((pokemon) => (
            <Card key={pokemon.id} pokemon={pokemon} />
          ))}
        </div>

      </div>
    </div>
  )
}

export default App
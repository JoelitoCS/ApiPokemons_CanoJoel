export function Card ({ pokemon }) {

    return(

        <div className="bg-white border border-gray-200 rounded-lg shadow-md p-4 w-60 h-80 flex flex-col items-center hover:scale-105 transition-transform duration-300">
            <img className="w-35 h-35" src={pokemon.imagen} alt={pokemon.nombre} />
            <h2 className="text-xl font-bold mb-2">{pokemon.nombre}</h2>
            <p className="text-gray-700">ID: {pokemon.id}</p>
            <p className="text-gray-700">Tipo: {pokemon.tipo}</p>
            <p className="text-gray-700">Peso: {pokemon.peso} kg</p>
            <p className="text-gray-700">Altura: {pokemon.altura} m</p>
        </div>

    )


}
import type { PokemonType } from "../type/PokemonType"



export default function PokemonComponent({ pokemon,setSelectedPokemon }: { pokemon: PokemonType , setSelectedPokemon: (evo : PokemonType)=>void}) {



    return (
        <div onClick={() => setSelectedPokemon(pokemon)} className="pokemon">
            <div className="pokemon-info">
                <p>{pokemon.id}</p>
                <p>{pokemon.name}</p>
            </div>
            <img alt={pokemon.name} src={pokemon.image}></img>
        </div>
    )
}
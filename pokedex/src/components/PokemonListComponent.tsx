import PokemonComponent from "./PokemonComponent"
import type { PokemonType } from "../type/PokemonType"

export default function PokemonListComponent({ pokemons,setSelectedPokemon }: { pokemons: PokemonType[] , setSelectedPokemon: (pokemon : PokemonType)=>void}) {

    
    return(
        pokemons.map((pokemon, i) => (
            <PokemonComponent setSelectedPokemon={setSelectedPokemon} key={i} pokemon={pokemon}/>
        ))
    )
}
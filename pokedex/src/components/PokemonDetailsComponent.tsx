import type { PokemonType } from "../type/PokemonType"


export default function PokemonDetailsComponent({ pokemon, evolution }: { pokemon: PokemonType, evolution: PokemonType | null}) {

    console.log(evolution);

    return (
        <div className="pokemon-details-content">
            <div className="pokemon-details-top">
                <p>n°{pokemon.id}</p>
                <img src={pokemon.image} alt={pokemon.name} />
                <h1>{pokemon.name}</h1>
                <div className="pokemon-details-types">
                    <h3>Types</h3>
                    <div className="pokemon-details-types-img">
                        {pokemon.apiTypes.map((type, i) => (
                            <img key={i} src={type.image} alt={type.name} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
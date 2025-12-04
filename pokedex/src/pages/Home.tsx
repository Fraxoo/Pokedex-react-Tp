import PokemonListComponent from "../components/PokemonListComponent"
import PokemonDetailsComponent from "../components/PokemonDetailsComponent"
import SearchComponent from "../components/SearchComponent"
import type { PokemonType } from "../type/PokemonType"
import { useEffect, useState } from "react"
import "../style.css"
import PokemonComponent from "../components/PokemonComponent"

export default function Home() {

    const [pokemons, setPokemons] = useState<PokemonType[]>([])
    const [selectedPokemon, setSelectedPokemon] = useState<PokemonType>();
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [evolution, setEvolution] = useState<PokemonType | null>(null);
    const [searchValue, setSearchValue] = useState("");
    const [result, setResult] = useState<PokemonType[] | null>(null);


    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchValue(e.target.value)
    }

    console.log(result);

    useEffect(() => {
        if (searchValue === "") {
            setResult(null);
            return;
        }
        const filtre = pokemons.filter(p =>
            p.name.toLowerCase().includes(searchValue.toLowerCase())
        );

        if (filtre.length === 0) {
            setError("Aucun résultat")
            return
        }

        setResult(filtre)
    }, [searchValue])

    console.log(error);
    


    useEffect(() => {
        setLoading(true)
        async function loadPokemons() {
            try {
                const res = await fetch(`https://pokebuildapi.fr/api/v1/pokemon/`)

                if (!res.ok) {
                    setError("Erreur serveur ")
                    console.log(error);
                    return;
                }

                const data = await res.json();
                setPokemons(data);
            } catch (err) {
                console.log(err)
            } finally {
                setLoading(false)
            }
        }

        loadPokemons();
    }, [])

    useEffect(() => {

        if(!selectedPokemon){
            return
        }
        setLoading(false)
        setEvolution(null)
        async function loadEvolution() {
            try {
                const res = await fetch(`https://pokebuildapi.fr/api/v1/pokemon/${selectedPokemon?.apiEvolutions[0].name}`)

                if (!res.ok) {
                    setError("Erreur serveur ")
                    console.log(error);
                    return;
                }

                const data = await res.json();
                console.log(data);
                setEvolution(data)
            } catch (err) {
                console.log(err)
            } finally {
                setLoading(false)
            }
        }
        loadEvolution();

    }, [selectedPokemon])

    return (
        <>
            {loading ? "Chargement" :
                <div className="main">
                    <div className="pokemon-list">
                        {error ? (
                            error
                        ) : (
                            pokemons && (
                                <PokemonListComponent
                                    setSelectedPokemon={setSelectedPokemon}
                                    pokemons={result ? result : pokemons}
                                />
                            )
                        )}
                    </div>
                    <div className="pokemon-details">
                        <SearchComponent handleChange={handleChange} />
                        {selectedPokemon &&
                            <>
                                <PokemonDetailsComponent
                                    evolution={evolution}
                                    pokemon={selectedPokemon} />
                                <div>
                                    <h2>Evolution</h2>
                                    {evolution ?
                                        <PokemonComponent setSelectedPokemon={setSelectedPokemon} pokemon={evolution} />
                                        : "Aucune Evolution"
                                    }
                                </div>
                            </>
                        }
                    </div>
                </div>
            }
        </>
    )
}



export type PokemonType = {
    id: number;
    name: string;
    image: string;
    apiTypes: {
        name: string;
        image: string;
    }[];
    apiEvolutions: {
        name: string,
        id: number;
    }[];
};

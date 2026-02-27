import { Cache } from "./pokecache.js";

export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";
    private cache: Cache;

    constructor(interval: number) {
        this.cache = new Cache(interval)
    }

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        const url = pageURL || `${PokeAPI.baseURL}/location-area`;

        const cached = this.cache.get<ShallowLocations>(url);


        if (cached) {
            return cached;
        } 
        try {
            const response = await fetch(url) ;

            if (!response.ok) {
                throw new Error("something went wrong!");
            }

            const locations: ShallowLocations = await response.json();
            this.cache.add(url, locations);
            return locations;
        } catch (e){
            throw new Error(`There was an error fetching the locations: ${(e as Error).message}`);
        }   
    }

    async fetchLocation(locationName: string): Promise<Location> {
        const url = `${PokeAPI.baseURL}/location-area/${locationName}`;

        const cached = this.cache.get<Location>(url);

        if (cached) {
            return cached;
        }

        try {
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error("something went wrong!");
            }
    
            const location: Location = await response.json();
            this.cache.add(url, location);
            return location;
        } catch (e) {
            throw new Error(`There was an error fetching the location: ${(e as Error).message}`);
        }
    }

    async fetchPokemon(pokemonName: string): Promise<Pokemon> {
        const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;

        const cached = this.cache.get<Pokemon>(url);

        if (cached) {
            return cached;
        }

        try {
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error("something went wrong!");
            }
    
            const pokemon: Pokemon = await response.json();
            this.cache.add(url, pokemon);
            return pokemon;
        } catch (e) {
            throw new Error(`There was an error fetching the pokemon information: ${(e as Error).message}`);
        }
    }
}

export type ShallowLocations = {
    count: number;
    next: string;
    previous: string;
    results : {
        name: string;
        url: string;
    }[];
};

export type Location = {
    id: number;
    name: string;
    game_index: number;
    encounter_method_rates: {
        encounter_method: {
            name: string;
            url: string;
        };
        version_details: {
            rate: number;
            version: {
                name: string;
                ulr: string;
            }
        }[];
    }[];
    location: {
        name: string;
        url: string;
    };
    names: {
        name: string;
        language: {
        name: string;
        url: string;
        };  
    }[];
    pokemon_encounters: {
        pokemon: {
            name: string;
            url: string;
        };
        version_details: {
            version: {
                name: string;
                url: string;
            }; 
            max_chance: number;
            encounter_details: {
                min_level: number;
                max_level: number;
                condition_values: any[];
                chance: number;
                method: {
                    name: string;
                    url: string;
                };        
            }[];       
        }[]; 
    }[];
};

export type Pokemon = {
    id: number;
    name: string;
    base_experience: number;
    height: number;
    is_default: boolean;
    order: number;
    weight: number;
    abilities: {
        is_hidden: boolean;
        slot: number;
        ability: {
            name: string;
            url: string;
        }
    }[];
    forms: {
        name: string;
        url: string;
    }[];
    game_indices: {
        game_index: number;
        version: {
            name: string;
            url: string;
        };
    }[];
    held_items: {
        item: {
            name: string;
            url: string;
        };
        version_details: {
            rarity: number;
            version: {
                name: string;
                url: string;
            }
        }[];
    }[];
   
    moves: {
        move: {
            name: string;
            url: string;
        };
        version_group_details: {
            level_learned_at: number;
            version_group: {
                name: string;
                url: string;
            };
            move_learn_method: {
                name: string;
                url: string;
            };
            order: number;
        }[];
    }[];
    species: {
        name: string;
        url: string;
    };
    stats: {
        base_stat: number;
        effort: number;
        stat: {
            name: string;
            url: string;
        };
    }[];
    types: {
        slot: number;
        type: {
            name: string;
            url: string;
        };
    }[];
}
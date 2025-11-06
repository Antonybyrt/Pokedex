import { ApiService } from "./Api.service";
import type { Pokemon, Type, PokemonFilters } from '@/types/pokemon';
import axios from 'axios';
import { ServiceResult } from "./service.result";

export class PokemonService {
    static async getPokemons(filters: PokemonFilters = {}): Promise<ServiceResult<Pokemon[] | undefined>> {
        try {
            const params = new URLSearchParams();
            
            if (filters.page) params.append('page', filters.page.toString());
            if (filters.limit) params.append('limit', filters.limit.toString());
            if (filters.typeId) params.append('typeId', filters.typeId.toString());
            if (filters.types) {
                filters.types.forEach(typeId => params.append('types', typeId.toString()));
            }
            if (filters.name) params.append('name', filters.name);

            const res = await axios.get<Pokemon[]>(`${ApiService.baseURL}/pokemons?${params.toString()}`);
            
            if (res.status === 200) {
                return ServiceResult.success(res.data);
            }
            
            return ServiceResult.failed();
        } catch(err) {
            console.log(err);
            return ServiceResult.failed();
        }
    }

    static async getPokemonById(pokedexId: number): Promise<ServiceResult<Pokemon | undefined>> {
        try {
            const res = await axios.get<Pokemon>(`${ApiService.baseURL}/pokemons/${pokedexId}`);
            
            if (res.status === 200) {
                return ServiceResult.success(res.data);
            }
            
            return ServiceResult.failed();
        } catch(err) {
            console.log(err);
            return ServiceResult.failed();
        }
    }

    static async getTypes(): Promise<ServiceResult<Type[] | undefined>> {
        try {
            const res = await axios.get<Type[]>(`${ApiService.baseURL}/types`);
            
            if (res.status === 200) {
                return ServiceResult.success(res.data);
            }
            
            return ServiceResult.failed();
        } catch(err) {
            console.log(err);
            return ServiceResult.failed();
        }
    }
}

import { Persona } from "../entities/Persona";

export interface IPersonaRepository {
    getPersonas(): Promise<Persona[]>;
    getPersona(id: number): Promise<Persona>;
    addPersona(persona: Persona): Promise<boolean>;
    updatePersona(id: number, personaModificada: Persona): Promise<number>;
    deletePersona(id: number): Promise<number>;
}

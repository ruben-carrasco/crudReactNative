import { Persona } from "../entities/Persona";
import { PersonaWithNombreDeptDto } from "../DTOs/PersonaWithNombreDeptDTO";

export interface IPersonaUseCase {
    getPersonas(): Promise<Persona[]>;
    getPersona(id: number): Promise<Persona>;
    addPersona(persona: Persona): Promise<boolean>;
    updatePersona(id: number, personaModificada: Persona): Promise<number>;
    deletePersona(id: number): Promise<number>;
    getPersonaConNombreDept(id: number): Promise<PersonaWithNombreDeptDto>;
    getPersonasConNombreDept(): Promise<PersonaWithNombreDeptDto[]>;
}

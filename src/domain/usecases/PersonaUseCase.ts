import { inject, injectable } from "inversify";
import { TYPES } from "../../core/types";
import { PersonaWithNombreDeptDto } from "../DTOs/PersonaWithNombreDeptDTO";
import { Persona } from "../entities/Persona";
import { PersonaMapper } from "../mappers/PersonaMapper";
import { IDepartamentoRepository } from "../repositories/IDepartamentoRepository";
import { IPersonaRepository } from "../repositories/IPersonaRepository";
import { IPersonaUseCase } from "./IPersonaUseCase";

@injectable()
export class PersonaUseCase implements IPersonaUseCase {
    private _personaRepo: IPersonaRepository;
    private _departamentoRepo: IDepartamentoRepository;

    constructor(
        @inject(TYPES.IPersonaRepository) personaRepo: IPersonaRepository,
        @inject(TYPES.IDepartamentoRepository) departamentoRepo: IDepartamentoRepository
    ) {
        this._personaRepo = personaRepo;
        this._departamentoRepo = departamentoRepo;
    }

    async getPersonas(): Promise<Persona[]> {
        const personas = await this._personaRepo.getPersonas();

        // Regla: Viernes (5) y Sábados (6) solo devuelve personas mayores de 18
        const today = new Date();
        const dayOfWeek = today.getDay();

        if (dayOfWeek === 5 || dayOfWeek === 6) {
            return personas.filter(persona => {
                const age = this.calculateAge(persona.fechaNacimiento);
                return age >= 18;
            });
        }

        return personas;
    }

    async getPersona(id: number): Promise<Persona> {
        return await this._personaRepo.getPersona(id);
    }

    async addPersona(persona: Persona): Promise<boolean> {
        return await this._personaRepo.addPersona(persona);
    }

    async updatePersona(id: number, personaModificada: Persona): Promise<number> {
        return await this._personaRepo.updatePersona(id, personaModificada);
    }

    async deletePersona(id: number): Promise<number> {
        // Regla: Domingo (0) no se permite eliminar personas
        const today = new Date();
        const dayOfWeek = today.getDay();

        if (dayOfWeek === 0) {
            throw new Error("No se pueden eliminar personas los domingos");
        }

        return await this._personaRepo.deletePersona(id);
    }

    async getPersonaConNombreDept(id: number): Promise<PersonaWithNombreDeptDto> {
        const persona = await this._personaRepo.getPersona(id);
        const departamento = await this._departamentoRepo.getDepartamento(persona.idDepartamento);

        return PersonaMapper.toPersonaWithNombreDeptDto(persona, departamento.nombre);
    }

    async getPersonasConNombreDept(): Promise<PersonaWithNombreDeptDto[]> {
        const personas = await this.getPersonas();
        const departamentos = await this._departamentoRepo.getDepartamentos();

        return personas.map(persona => {
            const departamento = departamentos.find(d => d.id === persona.idDepartamento);
            const nombreDept = departamento ? departamento.nombre : "Sin departamento";
            return PersonaMapper.toPersonaWithNombreDeptDto(persona, nombreDept);
        });
    }

    // Metodo para calcular la edad a partir de la fecha de nacimiento
    private calculateAge(birthDate: Date): number {
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();

        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }

        return age;
    }
}

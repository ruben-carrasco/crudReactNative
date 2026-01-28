import { injectable, inject } from "inversify";
import { makeAutoObservable } from "mobx";
import { TYPES } from "../../core/types";
import { IPersonaUseCase } from "../../domain/usecases/IPersonaUseCase";
import { Persona } from "../../domain/entities/Persona";

@injectable()
export class PersonaViewModel {
    private _personaUseCase: IPersonaUseCase;
    private _personas: Persona[] = [];
    private _personaSeleccionada: Persona | null = null;
    private _loading: boolean = false;
    private _error: string | null = null;

    constructor(@inject(TYPES.IPersonaUseCase) personaUseCase: IPersonaUseCase) {
        this._personaUseCase = personaUseCase;
        makeAutoObservable(this);
    }

    get personas(): Persona[] {
        return this._personas;
    }

    get personaSeleccionada(): Persona | null {
        return this._personaSeleccionada;
    }

    get loading(): boolean {
        return this._loading;
    }

    get error(): string | null {
        return this._error;
    }

    async cargarPersonas(): Promise<void> {
        this._loading = true;
        this._error = null;
        try {
            this._personas = await this._personaUseCase.getPersonas();
        } catch (error) {
            this._error = error instanceof Error ? error.message : "Error desconocido";
        } finally {
            this._loading = false;
        }
    }

    async cargarPersona(id: number): Promise<void> {
        this._loading = true;
        this._error = null;
        try {
            this._personaSeleccionada = await this._personaUseCase.getPersona(id);
        } catch (error) {
            this._error = error instanceof Error ? error.message : "Error desconocido";
        } finally {
            this._loading = false;
        }
    }

    async guardarPersona(persona: Persona): Promise<boolean> {
        this._loading = true;
        this._error = null;
        try {
            const resultado = await this._personaUseCase.addPersona(persona);
            if (resultado) {
                await this.cargarPersonas();
            }
            return resultado;
        } catch (error) {
            this._error = error instanceof Error ? error.message : "Error al guardar persona";
            return false;
        } finally {
            this._loading = false;
        }
    }

    async actualizarPersona(id: number, persona: Persona): Promise<boolean> {
        this._loading = true;
        this._error = null;
        try {
            console.log(`ViewModel: Actualizando persona ${id}`);
            const resultado = await this._personaUseCase.updatePersona(id, persona);
            console.log(`ViewModel: Resultado actualización = ${resultado}`);
            if (resultado > 0) {
                await this.cargarPersonas();
                return true;
            }
            this._error = "No se pudo actualizar la persona";
            return false;
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Error al actualizar persona";
            console.error(`ViewModel: Error al actualizar:`, errorMessage);
            this._error = errorMessage;
            return false;
        } finally {
            this._loading = false;
        }
    }

    async eliminarPersona(id: number): Promise<boolean> {
        this._loading = true;
        this._error = null;
        try {
            console.log(`ViewModel: Eliminando persona ${id}`);
            const resultado = await this._personaUseCase.deletePersona(id);
            console.log(`ViewModel: Resultado eliminación = ${resultado}`);
            if (resultado > 0) {
                await this.cargarPersonas();
                return true;
            }
            this._error = "No se pudo eliminar la persona";
            return false;
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Error al eliminar persona";
            console.error(`ViewModel: Error al eliminar:`, errorMessage);
            this._error = errorMessage;
            return false;
        } finally {
            this._loading = false;
        }
    }

    filtrarPersonas(busqueda: string): Persona[] {
        if (!busqueda.trim()) {
            return this._personas;
        }

        const searchLower = busqueda.toLowerCase();
        return this._personas.filter(persona =>
            persona.nombre.toLowerCase().includes(searchLower) ||
            persona.apellidos.toLowerCase().includes(searchLower) ||
            persona.telefono.includes(busqueda) ||
            persona.direccion.toLowerCase().includes(searchLower)
        );
    }

    limpiarSeleccion(): void {
        this._personaSeleccionada = null;
    }
}

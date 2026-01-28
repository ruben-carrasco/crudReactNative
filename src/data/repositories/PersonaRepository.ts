import { injectable } from "inversify";
import { Persona } from "../../domain/entities/Persona";
import { IPersonaRepository } from "../../domain/repositories/IPersonaRepository";
import { BaseApi } from "../api/BaseApi";

@injectable()
export class PersonaRepository implements IPersonaRepository {
    private _baseApi: BaseApi;

    constructor() {
        this._baseApi = new BaseApi();
    }

    async getPersonas(): Promise<Persona[]> {
        try {
            const response = await fetch(this._baseApi.getUrl("api/personasapi"), {
                method: "GET",
                headers: this._baseApi.getDefaultHeaders()
            });

            if (!response.ok) {
                if (response.status === 204) {
                    return [];
                }
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();

            return data.map((item: any) => {
            const { persona } = item;

            return new Persona(
                persona.id,
                persona.nombre,
                persona.apellidos,
                new Date(persona.fechaNacimiento),
                persona.telefono,
                persona.direccion,
                persona.foto,
                persona.idDepartamento
             );
            });
        } catch (error) {
            console.error("Error fetching personas:", error);
            return [];
        }
    }

    async getPersona(id: number): Promise<Persona> {
        try {
            const response = await fetch(this._baseApi.getUrl(`api/personasapi/${id}`), {
                method: "GET",
                headers: this._baseApi.getDefaultHeaders()
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();

            const { persona } = data

            return new Persona(
                persona.id,
                persona.nombre,
                persona.apellidos,
                new Date(persona.fechaNacimiento),
                persona.telefono,
                persona.direccion,
                persona.foto,
                persona.idDepartamento
            );
        } catch (error) {
            console.error(`Error fetching persona ${id}:`, error);
            throw error;
        }
    }

    async addPersona(persona: Persona): Promise<boolean> {
        try {
            // Formato YYYY-MM-DD para DateOnly (C# .NET)
            const fechaString = persona.fechaNacimiento.toISOString().split('T')[0];
            const response = await fetch(this._baseApi.getUrl("api/personasapi"), {
                method: "POST",
                headers: this._baseApi.getDefaultHeaders(),
                body: JSON.stringify({
                    nombre: persona.nombre,
                    apellidos: persona.apellidos,
                    fechaNacimiento: fechaString,
                    telefono: persona.telefono,
                    direccion: persona.direccion,
                    foto: persona.foto,
                    idDepartamento: persona.idDepartamento
                })
            });

            return response.ok;
        } catch (error) {
            console.error("Error adding persona:", error);
            return false;
        }
    }

    async updatePersona(id: number, personaModificada: Persona): Promise<number> {
        try {
            const url = this._baseApi.getUrl(`api/personasapi/${id}`);

            // Formato YYYY-MM-DD para DateOnly (C# .NET)
            const fechaString = personaModificada.fechaNacimiento.toISOString().split('T')[0];

            const body = {
                id: id,
                nombre: personaModificada.nombre,
                apellidos: personaModificada.apellidos,
                fechaNacimiento: fechaString,
                telefono: personaModificada.telefono,
                direccion: personaModificada.direccion,
                foto: personaModificada.foto,
                idDepartamento: personaModificada.idDepartamento
            };

            console.log(`Actualizando persona ${id}:`, url, body);

            const response = await fetch(url, {
                method: "PUT",
                headers: this._baseApi.getDefaultHeaders(),
                body: JSON.stringify(body)
            });

            console.log(`Respuesta actualización persona ${id}:`, response.status, response.ok);

            if (!response.ok) {
                const errorText = await response.text();
                console.error(`Error en actualización: ${response.status} - ${errorText}`);
                throw new Error(`Error al actualizar: ${response.status} - ${errorText}`);
            }

            return 1;
        } catch (error) {
            console.error(`Error updating persona ${id}:`, error);
            throw error;
        }
    }

    async deletePersona(id: number): Promise<number> {
        try {
            const url = this._baseApi.getUrl(`api/personasapi/${id}`);
            console.log(`Eliminando persona ${id}:`, url);

            const response = await fetch(url, {
                method: "DELETE",
                headers: this._baseApi.getDefaultHeaders()
            });

            console.log(`Respuesta eliminación persona ${id}:`, response.status, response.ok);

            if (!response.ok) {
                const errorText = await response.text();
                console.error(`Error en eliminación: ${response.status} - ${errorText}`);
                throw new Error(`Error al eliminar: ${response.status} - ${errorText}`);
            }

            return 1;
        } catch (error) {
            console.error(`Error deleting persona ${id}:`, error);
            throw error;
        }
    }
}

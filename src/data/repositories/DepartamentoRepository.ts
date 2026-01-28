import { injectable } from "inversify";
import { BaseApi } from "../api/BaseApi";
import { IDepartamentoRepository } from "../../domain/repositories/IDepartamentoRepository";
import { Departamento } from "../../domain/entities/Departamento";

@injectable()
export class DepartamentoRepository implements IDepartamentoRepository {
    private _baseApi: BaseApi;

    constructor() {
        this._baseApi = new BaseApi();
    }

    async getDepartamentos(): Promise<Departamento[]> {
        try {
            const response = await fetch(this._baseApi.getUrl("api/departamentosapi"), {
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
            return data.map((item: any) => new Departamento(item.id, item.nombre));
        } catch (error) {
            console.error("Error fetching departamentos:", error);
            return [];
        }
    }

    async getDepartamento(id: number): Promise<Departamento> {
        try {
            const response = await fetch(this._baseApi.getUrl(`api/departamentosapi/${id}`), {
                method: "GET",
                headers: this._baseApi.getDefaultHeaders()
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            return new Departamento(data.id, data.nombre);
        } catch (error) {
            console.error(`Error fetching departamento ${id}:`, error);
            throw error;
        }
    }

    async addDepartamento(departamento: Departamento): Promise<boolean> {
        try {
            const response = await fetch(this._baseApi.getUrl("api/departamentosapi"), {
                method: "POST",
                headers: this._baseApi.getDefaultHeaders(),
                body: JSON.stringify({
                    nombre: departamento.nombre
                })
            });

            return response.ok;
        } catch (error) {
            console.error("Error adding departamento:", error);
            return false;
        }
    }

    async updateDepartamento(id: number, deptModificado: Departamento): Promise<number> {
        try {
            const url = this._baseApi.getUrl(`api/departamentosapi/${id}`);
            const body = {
                id: id,
                nombre: deptModificado.nombre
            };

            console.log(`Actualizando departamento ${id}:`, url, body);

            const response = await fetch(url, {
                method: "PUT",
                headers: this._baseApi.getDefaultHeaders(),
                body: JSON.stringify(body)
            });

            console.log(`Respuesta actualización departamento ${id}:`, response.status, response.ok);

            if (!response.ok) {
                const errorText = await response.text();
                console.error(`Error en actualización: ${response.status} - ${errorText}`);
                throw new Error(`Error al actualizar: ${response.status} - ${errorText}`);
            }

            return 1;
        } catch (error) {
            console.error(`Error updating departamento ${id}:`, error);
            throw error;
        }
    }

    async deleteDepartamento(id: number): Promise<number> {
        try {
            const url = this._baseApi.getUrl(`api/departamentosapi/${id}`);
            console.log(`Eliminando departamento ${id}:`, url);

            const response = await fetch(url, {
                method: "DELETE",
                headers: this._baseApi.getDefaultHeaders()
            });

            console.log(`Respuesta eliminación departamento ${id}:`, response.status, response.ok);

            if (!response.ok) {
                const errorText = await response.text();
                console.error(`Error en eliminación: ${response.status} - ${errorText}`);
                throw new Error(`Error al eliminar: ${response.status} - ${errorText}`);
            }

            return 1;
        } catch (error) {
            console.error(`Error deleting departamento ${id}:`, error);
            throw error;
        }
    }
}

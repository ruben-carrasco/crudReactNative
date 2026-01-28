import { injectable, inject } from "inversify";
import { makeAutoObservable } from "mobx";
import { TYPES } from "../../core/types";
import { IDepartamentoUseCase } from "../../domain/usecases/IDepartamentoUseCase";
import { Departamento } from "../../domain/entities/Departamento";

@injectable()
export class DepartamentoViewModel {
    private _departamentoUseCase: IDepartamentoUseCase;
    private _departamentos: Departamento[] = [];
    private _departamentoSeleccionado: Departamento | null = null;
    private _loading: boolean = false;
    private _error: string | null = null;

    constructor(@inject(TYPES.IDepartamentoUseCase) departamentoUseCase: IDepartamentoUseCase) {
        this._departamentoUseCase = departamentoUseCase;
        makeAutoObservable(this);
    }

    get departamentos(): Departamento[] {
        return this._departamentos;
    }

    get departamentoSeleccionado(): Departamento | null {
        return this._departamentoSeleccionado;
    }

    get loading(): boolean {
        return this._loading;
    }

    get error(): string | null {
        return this._error;
    }

    async cargarDepartamentos(): Promise<void> {
        this._loading = true;
        this._error = null;
        try {
            this._departamentos = await this._departamentoUseCase.getDepartamentos();
        } catch (error) {
            this._error = error instanceof Error ? error.message : "Error desconocido";
        } finally {
            this._loading = false;
        }
    }

    async cargarDepartamento(id: number): Promise<void> {
        this._loading = true;
        this._error = null;
        try {
            this._departamentoSeleccionado = await this._departamentoUseCase.getDepartamento(id);
        } catch (error) {
            this._error = error instanceof Error ? error.message : "Error desconocido";
        } finally {
            this._loading = false;
        }
    }

    async guardarDepartamento(departamento: Departamento): Promise<boolean> {
        this._loading = true;
        this._error = null;
        try {
            const resultado = await this._departamentoUseCase.addDepartamento(departamento);
            if (resultado) {
                await this.cargarDepartamentos();
            }
            return resultado;
        } catch (error) {
            this._error = error instanceof Error ? error.message : "Error al guardar departamento";
            return false;
        } finally {
            this._loading = false;
        }
    }

    async actualizarDepartamento(id: number, departamento: Departamento): Promise<boolean> {
        this._loading = true;
        this._error = null;
        try {
            console.log(`DepartamentoViewModel: Actualizando departamento ${id}`);
            const resultado = await this._departamentoUseCase.updateDepartamento(id, departamento);
            console.log(`DepartamentoViewModel: Resultado actualización = ${resultado}`);
            if (resultado > 0) {
                await this.cargarDepartamentos();
                return true;
            }
            this._error = "No se pudo actualizar el departamento";
            return false;
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Error al actualizar departamento";
            console.error(`DepartamentoViewModel: Error al actualizar:`, errorMessage);
            this._error = errorMessage;
            return false;
        } finally {
            this._loading = false;
        }
    }

    async eliminarDepartamento(id: number): Promise<boolean> {
        this._loading = true;
        this._error = null;
        try {
            console.log(`DepartamentoViewModel: Eliminando departamento ${id}`);
            const resultado = await this._departamentoUseCase.deleteDepartamento(id);
            console.log(`DepartamentoViewModel: Resultado eliminación = ${resultado}`);
            if (resultado > 0) {
                await this.cargarDepartamentos();
                return true;
            }
            this._error = "No se pudo eliminar el departamento";
            return false;
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Error al eliminar departamento";
            console.error(`DepartamentoViewModel: Error al eliminar:`, errorMessage);
            this._error = errorMessage;
            return false;
        } finally {
            this._loading = false;
        }
    }

    filtrarDepartamentos(busqueda: string): Departamento[] {
        if (!busqueda.trim()) {
            return this._departamentos;
        }

        const searchLower = busqueda.toLowerCase();
        return this._departamentos.filter(dept =>
            dept.nombre.toLowerCase().includes(searchLower)
        );
    }

    limpiarSeleccion(): void {
        this._departamentoSeleccionado = null;
    }
}

import { Departamento } from "../entities/Departamento";

export interface IDepartamentoRepository {
    getDepartamentos(): Promise<Departamento[]>;
    getDepartamento(id: number): Promise<Departamento>;
    addDepartamento(departamento: Departamento): Promise<boolean>;
    updateDepartamento(id: number, deptModificado: Departamento): Promise<number>;
    deleteDepartamento(id: number): Promise<number>;
}

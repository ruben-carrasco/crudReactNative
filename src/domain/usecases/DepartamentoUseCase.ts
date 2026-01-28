import { injectable, inject } from "inversify";
import { TYPES } from "../../core/types";
import { IDepartamentoUseCase } from "./IDepartamentoUseCase";
import { IDepartamentoRepository } from "../repositories/IDepartamentoRepository";
import { Departamento } from "../entities/Departamento";

@injectable()
export class DepartamentoUseCase implements IDepartamentoUseCase {
    private _repo: IDepartamentoRepository;

    constructor(@inject(TYPES.IDepartamentoRepository) repo: IDepartamentoRepository) {
        this._repo = repo;
    }

    async getDepartamentos(): Promise<Departamento[]> {
        return await this._repo.getDepartamentos();
    }

    async getDepartamento(id: number): Promise<Departamento> {
        return await this._repo.getDepartamento(id);
    }

    async addDepartamento(departamento: Departamento): Promise<boolean> {
        return await this._repo.addDepartamento(departamento);
    }

    async updateDepartamento(id: number, deptModificado: Departamento): Promise<number> {
        return await this._repo.updateDepartamento(id, deptModificado);
    }

    async deleteDepartamento(id: number): Promise<number> {
        return await this._repo.deleteDepartamento(id);
    }
}

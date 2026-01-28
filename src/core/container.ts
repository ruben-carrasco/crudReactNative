import { Container as InversifyContainer } from "inversify";
import { TYPES } from "./types";
import { PersonaRepository } from "../data/repositories/PersonaRepository";
import { DepartamentoRepository } from "../data/repositories/DepartamentoRepository";
import { IPersonaRepository } from "../domain/repositories/IPersonaRepository";
import { IDepartamentoRepository } from "../domain/repositories/IDepartamentoRepository";
import { IPersonaUseCase } from "../domain/usecases/IPersonaUseCase";
import { IDepartamentoUseCase } from "../domain/usecases/IDepartamentoUseCase";
import { PersonaUseCase } from "../domain/usecases/PersonaUseCase";
import { DepartamentoUseCase } from "../domain/usecases/DepartamentoUseCase";
import { PersonaViewModel } from "../ui/viewmodels/PersonaViewModel";
import { DepartamentoViewModel } from "../ui/viewmodels/DepartamentoViewModel";

const container = new InversifyContainer();

// Bind Repositories
container.bind<IPersonaRepository>(TYPES.IPersonaRepository).to(PersonaRepository);
container.bind<IDepartamentoRepository>(TYPES.IDepartamentoRepository).to(DepartamentoRepository);

// Bind Use Cases
container.bind<IPersonaUseCase>(TYPES.IPersonaUseCase).to(PersonaUseCase);
container.bind<IDepartamentoUseCase>(TYPES.IDepartamentoUseCase).to(DepartamentoUseCase);

// Bind ViewModels as Singleton
container.bind<PersonaViewModel>(TYPES.PersonaViewModel).to(PersonaViewModel).inSingletonScope();
container.bind<DepartamentoViewModel>(TYPES.DepartamentoViewModel).to(DepartamentoViewModel).inSingletonScope();

export { container };

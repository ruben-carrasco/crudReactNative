import { Persona } from "../entities/Persona";
import { PersonaWithNombreDeptDto } from "../DTOs/PersonaWithNombreDeptDTO";

export class PersonaMapper {
    static toPersonaWithNombreDeptDto(
        persona: Persona,
        nombreDepartamento: string
    ): PersonaWithNombreDeptDto {
        return new PersonaWithNombreDeptDto(
            persona.id,
            persona.nombre,
            persona.apellidos,
            persona.fechaNacimiento,
            persona.telefono,
            persona.direccion,
            persona.foto,
            persona.idDepartamento,
            nombreDepartamento
        );
    }
}

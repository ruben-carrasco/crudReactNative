export class PersonaWithNombreDeptDto {
    private _id: number;
    private _nombre: string;
    private _apellidos: string;
    private _fechaNacimiento: Date;
    private _telefono: string;
    private _direccion: string;
    private _foto: string;
    private _idDepartamento: number;
    private _nombreDepartamento: string;

    constructor(
        id: number,
        nombre: string,
        apellidos: string,
        fechaNacimiento: Date,
        telefono: string,
        direccion: string,
        foto: string,
        idDepartamento: number,
        nombreDepartamento: string
    ) {
        this._id = id;
        this._nombre = nombre;
        this._apellidos = apellidos;
        this._fechaNacimiento = fechaNacimiento;
        this._telefono = telefono;
        this._direccion = direccion;
        this._foto = foto;
        this._idDepartamento = idDepartamento;
        this._nombreDepartamento = nombreDepartamento;
    }

    get id(): number {
        return this._id;
    }

    get nombre(): string {
        return this._nombre;
    }

    get apellidos(): string {
        return this._apellidos;
    }

    get fechaNacimiento(): Date {
        return this._fechaNacimiento;
    }

    get telefono(): string {
        return this._telefono;
    }

    get direccion(): string {
        return this._direccion;
    }

    get foto(): string {
        return this._foto;
    }

    get idDepartamento(): number {
        return this._idDepartamento;
    }

    get nombreDepartamento(): string {
        return this._nombreDepartamento;
    }
}

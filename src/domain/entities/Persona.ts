export class Persona {
    private _id: number;
    private _nombre: string;
    private _apellidos: string;
    private _fechaNacimiento: Date;
    private _telefono: string;
    private _direccion: string;
    private _foto: string;
    private _idDepartamento: number;

    constructor(
        id: number,
        nombre: string,
        apellidos: string,
        fechaNacimiento: Date,
        telefono: string,
        direccion: string,
        foto: string,
        idDepartamento: number
    );
    constructor(
        id: number,
        nombre: string,
        apellidos: string,
        fechaNacimiento: Date,
        telefono: string,
        direccion: string,
        foto: string,
        idDepartamento: number
    ) {
        this._id = id;
        this._nombre = nombre;
        this._apellidos = apellidos;
        this._fechaNacimiento = fechaNacimiento;
        this._telefono = telefono;
        this._direccion = direccion;
        this._foto = foto;
        this._idDepartamento = idDepartamento;
    }

    get id(): number {
        return this._id;
    }

    set id(id: number) {
        this._id = id;
    }

    get nombre(): string {
        return this._nombre;
    }

    set nombre(nombre: string) {
        this._nombre = nombre;
    }

    get apellidos(): string {
        return this._apellidos;
    }

    set apellidos(apellidos: string) {
        this._apellidos = apellidos;
    }

    get fechaNacimiento(): Date {
        return this._fechaNacimiento;
    }

    set fechaNacimiento(fechaNacimiento: Date) {
        this._fechaNacimiento = fechaNacimiento;
    }

    get telefono(): string {
        return this._telefono;
    }

    set telefono(telefono: string) {
        this._telefono = telefono;
    }

    get direccion(): string {
        return this._direccion;
    }

    set direccion(direccion: string) {
        this._direccion = direccion;
    }

    get foto(): string {
        return this._foto;
    }

    set foto(foto: string) {
        this._foto = foto;
    }

    get idDepartamento(): number {
        return this._idDepartamento;
    }

    set idDepartamento(idDepartamento: number) {
        this._idDepartamento = idDepartamento;
    }
}

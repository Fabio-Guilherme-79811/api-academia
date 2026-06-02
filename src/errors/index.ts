// ============================================================
// 🎯 TAREFA: Crie 3 classes de erro!
// ============================================================
//
// 1. AppError extends Error
//    - constructor(statusCode: number, message: string)
//    - super(message), this.name = "AppError"
//
// 2. NotFoundError extends AppError
//    - constructor(recurso: string)
//    - super(404, `${recurso} não encontrado`)
//
// 3. ValidationError extends AppError
//    - constructor(erros: string[])
//    - super(400, "Dados inválidos"), erros público
//
// Exporte as 3!
// ============================================================

export class AppError extends Error {
    public readonly statusCode: number;

    constructor(statusCode: number, message: string) {
        super(message);
        this.statusCode = statusCode;
        this.name = "AppError";
        Object.setPrototypeOf(this, new.target.prototype);
    }
}

export class NotFoundError extends AppError {
    constructor(recurso: string) {
        super(404, `${recurso} não encontrado`);
        this.name = "NotFoundError";
    }
}

export class ValidationError extends AppError {
    public readonly erros: string[];

    constructor(erros: string[]) {
        super(400, "Dados inválidos");
        this.name = "ValidationError";
        this.erros = erros;
    }
}
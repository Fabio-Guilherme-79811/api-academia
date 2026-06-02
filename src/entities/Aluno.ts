// ============================================================
// 🎯 TAREFA: Crie a CLASSE Aluno aqui!
// ============================================================
// Veja como o professor fez a classe Animal no Pet Shop.
// Sua classe Aluno deve seguir o MESMO padrão:
//
// import { IEntidade, Plano, CriarAlunoDTO } from "../interfaces";
// import { ValidationError } from "../errors";
//
// const PLANOS_VALIDOS: Plano[] = ["Básico", "Premium", "VIP"];
//
// export class Aluno implements IEntidade {
//
//   Propriedades PRIVADAS:
//     _id, _nome, _email, _plano, _mensalidade, _ativo
//
//   Constructor:
//     (id, nome, email, plano, mensalidade, ativo = true)
//
//   Getters: id, nome, email, plano, mensalidade, ativo
//
//   Setters com validação:
//     nome: não pode ser vazio
//     email: deve conter "@"
//     plano: deve estar na lista
//     mensalidade: deve ser > 0
//
//   Métodos de domínio:
//     desativar(): void — this._ativo = false
//     ativar(): void — this._ativo = true
//     descrever(): string — "Nome (Plano, R$ X, ativo/inativo)"
//
//   Método estático:
//     static validar(dados: CriarAlunoDTO): void — throw ValidationError
//
//   Serialização:
//     static fromJSON(obj: any): Aluno
//     toJSON(): Record<string, unknown>
// }
// ============================================================

import { IEntidade, Plano, CriarAlunoDTO } from "../interfaces";
import { ValidationError } from "../errors";

const PLANOS_VALIDOS: Plano[] = ["Básico", "Premium", "VIP"];

export class Aluno implements IEntidade {
  // Propriedades PRIVADAS (Ajustado _id para number)
  private _id: number;
  private _nome: string;
  private _email: string;
  private _plano: Plano;
  private _mensalidade: number;
  private _ativo: boolean;

  // Constructor (Ajustado id para number)
  constructor(
    id: number,
    nome: string,
    email: string,
    plano: Plano,
    mensalidade: number,
    ativo: boolean = true
  ) {
    this._id = id;
    this._ativo = ativo;
    
    // Valida os dados antes de salvar nas propriedades privadas
    Aluno.validar({ nome, email, plano, mensalidade });

    this._nome = nome;
    this._email = email;
    this._plano = plano;
    this._mensalidade = mensalidade;
  }

  // Getters (Ajustado getter id para retornar number)
  public get id(): number {
    return this._id;
  }

  public get nome(): string {
    return this._nome;
  }

  public get email(): string {
    return this._email;
  }

  public get plano(): Plano {
    return this._plano;
  }

  public get mensalidade(): number {
    return this._mensalidade;
  }

  public get ativo(): boolean {
    return this._ativo;
  }

  // Setters com validação em formato de Array []
  public set nome(nome: string) {
    if (!nome || nome.trim() === "") {
      throw new ValidationError(["Nome não pode ser vazio"]);
    }
    this._nome = nome;
  }

  public set email(email: string) {
    if (!email.includes("@")) {
      throw new ValidationError(["Email deve conter \"@\""]);
    }
    this._email = email;
  }

  public set plano(plano: Plano) {
    if (!PLANOS_VALIDOS.includes(plano)) {
      throw new ValidationError(["Plano deve estar na lista"]);
    }
    this._plano = plano;
  }

  public set mensalidade(mensalidade: number) {
    if (mensalidade <= 0) {
      throw new ValidationError(["Mensalidade deve ser > 0"]);
    }
    this._mensalidade = mensalidade;
  }

  // Métodos de domínio
  public desativar(): void {
    this._ativo = false;
  }

  public ativar(): void {
    this._ativo = true;
  }

  public descrever(): string {
    const status = this._ativo ? "ativo" : "inativo";
    return `${this._nome} (${this._plano}, R$ ${this._mensalidade}, ${status})`;
  }

  // Método estático com validação acumulada em arrays
  public static validar(dados: CriarAlunoDTO): void {
    const erros: string[] = [];

    if (!dados.nome || dados.nome.trim() === "") {
      erros.push("Nome não pode ser vazio");
    }
    if (!dados.email || !dados.email.includes("@")) {
      erros.push("Email deve conter \"@\"");
    }
    if (!PLANOS_VALIDOS.includes(dados.plano)) {
      erros.push("Plano deve estar na lista");
    }
    if (dados.mensalidade <= 0) {
      erros.push("Mensalidade deve ser > 0");
    }

    if (erros.length > 0) {
      throw new ValidationError(erros);
    }
  }

  // Serialização
  public static fromJSON(obj: any): Aluno {
    return new Aluno(
      obj.id,
      obj.nome,
      obj.email,
      obj.plano,
      obj.mensalidade,
      obj.ativo
    );
  }

  public toJSON(): Record<string, unknown> {
    return {
      id: this._id,
      nome: this._nome,
      email: this._email,
      plano: this._plano,
      mensalidade: this._mensalidade,
      ativo: this._ativo,
    };
  }
}
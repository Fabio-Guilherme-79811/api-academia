// ============================================================
// 🎯 TAREFA: Crie o Repository<T> genérico!
// ============================================================
// IGUAL ao do professor (Pet Shop), mas vocês escrevem!
//
// import { readFile, writeFile } from "fs/promises";
// import { IEntidade } from "../interfaces";
// import { NotFoundError } from "../errors";
//
// export class JsonRepository<T extends IEntidade> {
//   constructor(
//     private arquivo: string,
//     private fromJSON: (obj: any) => T  // ← função de conversão!
//   ) {}
//
//   Métodos PRIVATE:
//     carregar(): converte JSON → instâncias com this.fromJSON(obj)
//     salvar(): JSON.stringify chama toJSON() automaticamente
//
//   Métodos PUBLIC:
//     listarTodos, buscarPorId (throw NotFoundError),
//     adicionar, atualizar, remover
// }
// ============================================================

import { readFile, writeFile } from "fs/promises";
import { IEntidade } from "../interfaces";
import { NotFoundError } from "../errors";

export class JsonRepository<T extends IEntidade> {
  constructor(
    private arquivo: string,
    private fromJSON: (obj: any) => T
  ) {}

  private async carregar(): Promise<T[]> {
    try {
      const dadosBrutos = await readFile(this.arquivo, "utf-8");

      if (!dadosBrutos.trim()) return [];

      const listaAnonima = JSON.parse(dadosBrutos);

      if (!Array.isArray(listaAnonima)) {
        return [];
      }

      return listaAnonima.map((obj) => this.fromJSON(obj));
    } catch (error: any) {
      if (error.code === "ENOENT") {
        return [];
      }
      throw error;
    }
  }

  private async salvar(dados: T[]): Promise<void> {
    const jsonString = JSON.stringify(dados, null, 2);
    await writeFile(this.arquivo, jsonString, "utf-8");
  }

  public async listarTodos(): Promise<T[]> {
    return this.carregar();
  }

  public async buscarPorId(id: string | number): Promise<T> {
    const dados = await this.carregar();
    const item = dados.find((e) => e.id === id);

    if (!item) {
      throw new NotFoundError(`Registro com ID ${id}`);
    }

    return item;
  }

  public async adicionar(item: T): Promise<T> {
    const dados = await this.carregar();
    dados.push(item);
    await this.salvar(dados);
    return item;
  }

  // 🔥 AQUI ESTÁ A CORREÇÃO IMPORTANTE
  public async atualizar(
    id: string | number,
    itemAtualizado: Partial<T>
  ): Promise<T> {
    const dados = await this.carregar();
    const index = dados.findIndex((e) => e.id === id);

    if (index === -1) {
      throw new NotFoundError(`Registro com ID ${id}`);
    }

    dados[index] = {
      ...dados[index],
      ...itemAtualizado,
      id
    };

    await this.salvar(dados);
    return dados[index];
  }

  public async remover(id: string | number): Promise<void> {
    const dados = await this.carregar();
    const index = dados.findIndex((e) => e.id === id);

    if (index === -1) {
      throw new NotFoundError(`Registro com ID ${id}`);
    }

    dados.splice(index, 1);
    await this.salvar(dados);
  }
}
// ============================================================
// 🎯 TAREFA: Crie o Controller com try/catch + next(erro)!
// ============================================================
//
// import { Request, Response, NextFunction } from "express";
// import { AlunoModel } from "../models/alunoModel";
// import { ApiResponse, AlunoParams, FiltroQuery, CriarAlunoDTO } from "../interfaces";
// import { Aluno } from "../entities/Aluno";
//
// const model = new AlunoModel();
//
// 5 funções API (try/catch + next):
//   listar:      model.listarTodos() + filtro por plano e ativo
//   buscarPorId: model.buscarPorId(Number(req.params.id))
//   criar:       model.criar(req.body as CriarAlunoDTO) → 201
//   atualizar:   model.atualizarAluno(id, req.body)
//   remover:     model.remover(id)
//
// O Model usa Aluno.validar() → throw. Controller NÃO valida!
// ============================================================

import { Request, Response, NextFunction } from "express";
import { AlunoModel } from "../models/alunoModel";
import { ApiResponse, AlunoParams, FiltroQuery, CriarAlunoDTO } from "../interfaces";
import { Aluno } from "../entities/Aluno";

const model = new AlunoModel();

export const AlunoController = {
  listar: async (
    req: Request<unknown, unknown, unknown, FiltroQuery>,
    res: Response<ApiResponse<Aluno[]>>,
    next: NextFunction
  ): Promise<void> => {
    try {
      const alunos = await model.listarTodos();
      res.status(200).json({
        sucesso: true,
        dados: alunos
      });
    } catch (error) {
      next(error);
    }
  },

  buscarPorId: async (
    req: Request<AlunoParams>,
    res: Response<ApiResponse<Aluno>>,
    next: NextFunction
  ): Promise<void> => {
    try {
      const id = Number(req.params.id);
      const aluno = await model.buscarPorId(id);
      res.status(200).json({
        sucesso: true,
        dados: aluno
      });
    } catch (error) {
      next(error);
    }
  },

  criar: async (
    req: Request<unknown, unknown, CriarAlunoDTO>,
    res: Response<ApiResponse<Aluno>>,
    next: NextFunction
  ): Promise<void> => {
    try {
      const novoAlunoData = req.body;
      const alunoCriado = await model.criar(novoAlunoData);
      res.status(201).json({
        sucesso: true,
        dados: alunoCriado
      });
    } catch (error) {
      next(error);
    }
  },

  atualizar: async (
    req: Request<AlunoParams, unknown, Partial<CriarAlunoDTO>>,
    res: Response<ApiResponse<Aluno>>,
    next: NextFunction
  ): Promise<void> => {
    try {
      const id = Number(req.params.id);
      const dadosAtualizados = req.body;
      const alunoAtualizado = await model.atualizarAluno(id, dadosAtualizados);
      res.status(200).json({
        sucesso: true,
        dados: alunoAtualizado
      });
    } catch (error) {
      next(error);
    }
  },

  remover: async (
    req: Request<AlunoParams>,
    res: Response<ApiResponse<{ id: number }>>,
    next: NextFunction
  ): Promise<void> => {
    try {
      const id = Number(req.params.id);
      await model.remover(id);
      res.status(200).json({
        sucesso: true,
        dados: { id }
      });
    } catch (error) {
      next(error);
    }
  }
};
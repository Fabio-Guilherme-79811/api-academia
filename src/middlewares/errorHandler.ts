// ============================================================
// 🎯 TAREFA: Crie o middleware de erro com 4 parâmetros!
// ============================================================
//
// import { Request, Response, NextFunction } from "express";
// import { AppError, ValidationError } from "../errors";
//
// 1. Se err instanceof ValidationError → 400 + erros[]
// 2. Se err instanceof AppError → statusCode + mensagem
// 3. Senão → console.error + 500
//
// ⚠️ ValidationError ANTES de AppError nos instanceof!
// ⚠️ NUNCA enviar err.stack na resposta!
// ============================================================

import { Request, Response, NextFunction } from "express";
import { AppError, ValidationError } from "../errors";

/**
 * Middleware global para captura e tratamento de erros (Error Handling Middleware)
 * Sempre deve conter os 4 parâmetros explicitamente tipados.
 */
export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  
  // 1. Regra: ValidationError DEVE vir antes de AppError
  if (err instanceof ValidationError) {
    res.status(400).json({
      sucesso: false,
      mensagem: "Erro de validação nos dados fornecidos.",
      // Supondo que sua classe ValidationError guarde a lista no atributo 'erros'
      erros: (err as any).erros || [err.message] 
    });
    return;
  }

  // 2. Regra: Se for uma instância de AppError (erros operacionais conhecidos)
  if (err instanceof AppError) {
    res.status((err as any).statusCode || 400).json({
      sucesso: false,
      mensagem: err.message
    });
    return;
  }

  // 3. Regra: Senão -> Erro desconhecido/infraestrutura (ex: queda de banco, bug de sintaxe)
  console.error("💥 [Erro Não Tratado]:", err);

  // NUNCA enviar err.stack na resposta por motivos de segurança!
  res.status(500).json({
    sucesso: false,
    mensagem: "Erro interno do servidor. Tente novamente mais tarde."
  });
};
-- CreateEnum
CREATE TYPE "EnumAcaoAuditoria" AS ENUM ('CRIACAO', 'ATUALIZACAO', 'EXCLUSAO_LOGICA', 'ATIVACAO', 'DESATIVACAO', 'ALTERACAO_PERFIL');

-- CreateTable
CREATE TABLE "auditorias" (
    "id" UUID NOT NULL,
    "usuario_responsavel_id" UUID NOT NULL,
    "acao" "EnumAcaoAuditoria" NOT NULL,
    "entidade" VARCHAR(100) NOT NULL,
    "entidade_id" VARCHAR(100),
    "detalhes" JSONB,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "usuarioId" UUID,

    CONSTRAINT "auditorias_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "auditorias_usuario_responsavel_id_idx" ON "auditorias"("usuario_responsavel_id");

-- CreateIndex
CREATE INDEX "auditorias_entidade_entidade_id_idx" ON "auditorias"("entidade", "entidade_id");

-- CreateIndex
CREATE INDEX "auditorias_acao_idx" ON "auditorias"("acao");

-- CreateIndex
CREATE INDEX "auditorias_created_at_idx" ON "auditorias"("created_at");

-- AddForeignKey
ALTER TABLE "auditorias" ADD CONSTRAINT "auditorias_usuario_responsavel_id_fkey" FOREIGN KEY ("usuario_responsavel_id") REFERENCES "usuarios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "auditorias" ADD CONSTRAINT "auditorias_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "usuarios"("id") ON DELETE SET NULL ON UPDATE CASCADE;

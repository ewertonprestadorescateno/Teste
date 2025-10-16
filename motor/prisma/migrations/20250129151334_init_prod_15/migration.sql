-- AlterTable
ALTER TABLE "EMS_CRT_APP" ADD COLUMN     "alteracao_endereco_emissao_plastico" TEXT,
ADD COLUMN     "canal_entrada" TEXT,
ADD COLUMN     "canal_solicitacao" TEXT,
ADD COLUMN     "cdrestricao" TEXT,
ADD COLUMN     "data_ativacao" TIMESTAMP(3),
ADD COLUMN     "descricao_modalidade" TEXT,
ADD COLUMN     "dias_entre_alteracao_endereco_ativacao" TEXT,
ADD COLUMN     "dias_entre_emissao_ativacao" TEXT,
ADD COLUMN     "dsrestricao" TEXT,
ADD COLUMN     "dtprocessamento" TIMESTAMP(3),
ADD COLUMN     "uf_anterior" TEXT;

-- AlterTable
ALTER TABLE "EMS_CRT_INCLUSAO_ADICIONAL" ADD COLUMN     "alteracao_endereco_emissao_plastico" TEXT,
ADD COLUMN     "canal_entrada" TEXT,
ADD COLUMN     "canal_solicitacao" TEXT,
ADD COLUMN     "cdrestricao" TEXT,
ADD COLUMN     "data_ativacao" TIMESTAMP(3),
ADD COLUMN     "descricao_modalidade" TEXT,
ADD COLUMN     "dias_entre_alteracao_endereco_ativacao" TEXT,
ADD COLUMN     "dias_entre_emissao_ativacao" TEXT,
ADD COLUMN     "dsrestricao" TEXT,
ADD COLUMN     "dtprocessamento" TIMESTAMP(3),
ADD COLUMN     "uf_anterior" TEXT;

-- AlterTable
ALTER TABLE "EMS_CRT_UPGRADE" ADD COLUMN     "alteracao_endereco_emissao_plastico" TEXT,
ADD COLUMN     "canal_entrada" TEXT,
ADD COLUMN     "canal_solicitacao" TEXT,
ADD COLUMN     "cdrestricao" TEXT,
ADD COLUMN     "data_ativacao" TIMESTAMP(3),
ADD COLUMN     "descricao_modalidade" TEXT,
ADD COLUMN     "dias_entre_alteracao_endereco_ativacao" TEXT,
ADD COLUMN     "dias_entre_emissao_ativacao" TEXT,
ADD COLUMN     "dsrestricao" TEXT,
ADD COLUMN     "dtprocessamento" TIMESTAMP(3),
ADD COLUMN     "uf_anterior" TEXT;

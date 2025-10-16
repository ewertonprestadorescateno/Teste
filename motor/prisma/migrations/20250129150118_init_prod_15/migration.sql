-- CreateTable
CREATE TABLE "ATIVIDADES" (
    "id" SERIAL NOT NULL,
    "codigo" TEXT NOT NULL,
    "atividade" TEXT,
    "score" TEXT,
    "racional" TEXT,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "ATIVIDADES_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MUNICIPIOSBIFRONTEIRA" (
    "id" SERIAL NOT NULL,
    "cep" TEXT NOT NULL,
    "bairro" TEXT,
    "municipio" TEXT,
    "estado" TEXT,
    "paises" TEXT,
    "strcep" TEXT,
    "numbercep" BIGINT,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "MUNICIPIOSBIFRONTEIRA_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MUNICIPIOSFRONTEIRA" (
    "id" SERIAL NOT NULL,
    "cep" TEXT NOT NULL,
    "bairro" TEXT,
    "municipio" TEXT,
    "estado" TEXT,
    "paises" TEXT,
    "strcep" TEXT,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "MUNICIPIOSFRONTEIRA_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NACIONALIDADES" (
    "id" SERIAL NOT NULL,
    "nacionalidade" TEXT NOT NULL,
    "score" TEXT NOT NULL,
    "racional" TEXT,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "NACIONALIDADES_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PROFISSOES" (
    "id" SERIAL NOT NULL,
    "profissao" TEXT NOT NULL,
    "score" TEXT NOT NULL,
    "racional" TEXT,
    "strcep" TEXT,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "PROFISSOES_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "REGIOESAEROPORTOS" (
    "id" SERIAL NOT NULL,
    "cep" TEXT NOT NULL,
    "bairro" TEXT,
    "municipio" TEXT,
    "estado" TEXT,
    "cod" TEXT,
    "aeroporto" TEXT,
    "idaeroporto" TEXT,
    "strcep" TEXT,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "REGIOESAEROPORTOS_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "REGIOESFAVELAS" (
    "id" SERIAL NOT NULL,
    "cep" TEXT NOT NULL,
    "bairro" TEXT,
    "municipio" TEXT,
    "estado" TEXT,
    "nome" TEXT,
    "google" TEXT,
    "strcep" TEXT,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "REGIOESFAVELAS_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "REGIOESPORTOS" (
    "id" SERIAL NOT NULL,
    "cep" TEXT NOT NULL,
    "bairro" TEXT,
    "municipio" TEXT,
    "estado" TEXT,
    "cod" TEXT,
    "nomeportos" TEXT,
    "strcep" TEXT,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "REGIOESPORTOS_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "REGIOESRODOVIARIAS" (
    "id" SERIAL NOT NULL,
    "cep" TEXT,
    "bairro" TEXT,
    "municipio" TEXT,
    "estado" TEXT,
    "rodoviaria" TEXT,
    "google" TEXT,
    "strcep" TEXT,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "REGIOESRODOVIARIAS_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RESTRICOESCORREIOS" (
    "id" SERIAL NOT NULL,
    "cepinicial" TEXT NOT NULL,
    "cepfinal" TEXT NOT NULL,
    "estado" TEXT,
    "entregadomiciliar" TEXT,
    "entregainterna" TEXT,
    "strcepini" TEXT,
    "strcepfim" TEXT,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "RESTRICOESCORREIOS_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EMS_CRT_APP" (
    "id" SERIAL NOT NULL,
    "cartao" TEXT NOT NULL,
    "mci" TEXT,
    "nrcontacartao" TEXT,
    "dtemissaoplastico" TEXT,
    "idade" TEXT,
    "limiteconta" TEXT,
    "cep" TEXT,
    "cepanterior" TEXT,
    "cidadeatual" TEXT,
    "cidadeanterior" TEXT,
    "bairro" TEXT,
    "logradouro" TEXT,
    "municipiosbi" TEXT,
    "municipios" TEXT,
    "uf" TEXT,
    "regioesaeroportos" TEXT,
    "regioesportos" TEXT,
    "regioesrodoviarias" TEXT,
    "regioesfavelas" TEXT,
    "regioescorreios" TEXT,
    "atividade" TEXT,
    "total" TEXT,
    "motivopedido" TEXT,
    "entrega" TEXT,
    "createdBy" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "EMS_CRT_APP_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EMS_CRT_INCLUSAO_ADICIONAL" (
    "id" SERIAL NOT NULL,
    "cartao" TEXT NOT NULL,
    "mci" TEXT,
    "nrcontacartao" TEXT,
    "dtemissaoplastico" TEXT,
    "idade" TEXT,
    "limiteconta" TEXT,
    "cep" TEXT,
    "cepanterior" TEXT,
    "cidadeatual" TEXT,
    "cidadeanterior" TEXT,
    "bairro" TEXT,
    "logradouro" TEXT,
    "municipiosbi" TEXT,
    "municipios" TEXT,
    "uf" TEXT,
    "regioesaeroportos" TEXT,
    "regioesportos" TEXT,
    "regioesrodoviarias" TEXT,
    "regioesfavelas" TEXT,
    "regioescorreios" TEXT,
    "atividade" TEXT,
    "total" TEXT,
    "motivopedido" TEXT,
    "entrega" TEXT,
    "createdBy" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "EMS_CRT_INCLUSAO_ADICIONAL_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "INCLUSAO_CONTA_CARTAO" (
    "id" SERIAL NOT NULL,
    "cartao" TEXT NOT NULL,
    "mci" TEXT,
    "nrcontacartao" TEXT,
    "dtemissaoplastico" TEXT,
    "idade" TEXT,
    "limiteconta" TEXT,
    "cep" TEXT,
    "cepanterior" TEXT,
    "cidadeatual" TEXT,
    "cidadeanterior" TEXT,
    "bairro" TEXT,
    "logradouro" TEXT,
    "municipiosbi" TEXT,
    "municipios" TEXT,
    "uf" TEXT,
    "regioesaeroportos" TEXT,
    "regioesportos" TEXT,
    "regioesrodoviarias" TEXT,
    "regioesfavelas" TEXT,
    "regioescorreios" TEXT,
    "atividade" TEXT,
    "total" TEXT,
    "motivopedido" TEXT,
    "entrega" TEXT,
    "dias_entre_alteracao_endereco_ativacao" TEXT,
    "dias_entre_emissao_ativacao" TEXT,
    "alteracao_endereco_emissao_plastico" TEXT,
    "dtprocessamento" TIMESTAMP(3),
    "cdrestricao" TEXT,
    "dsrestricao" TEXT,
    "uf_anterior" TEXT,
    "data_ativacao" TIMESTAMP(3),
    "descricao_modalidade" TEXT,
    "canal_solicitacao" TEXT,
    "canal_entrada" TEXT,
    "createdBy" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "INCLUSAO_CONTA_CARTAO_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EMS_CRT_UPGRADE" (
    "id" SERIAL NOT NULL,
    "cartao" TEXT NOT NULL,
    "mci" TEXT,
    "nrcontacartao" TEXT,
    "dtemissaoplastico" TEXT,
    "idade" TEXT,
    "limiteconta" TEXT,
    "cep" TEXT,
    "cepanterior" TEXT,
    "cidadeatual" TEXT,
    "cidadeanterior" TEXT,
    "bairro" TEXT,
    "logradouro" TEXT,
    "municipiosbi" TEXT,
    "municipios" TEXT,
    "uf" TEXT,
    "regioesaeroportos" TEXT,
    "regioesportos" TEXT,
    "regioesrodoviarias" TEXT,
    "regioesfavelas" TEXT,
    "regioescorreios" TEXT,
    "atividade" TEXT,
    "total" TEXT,
    "motivopedido" TEXT,
    "entrega" TEXT,
    "createdBy" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "EMS_CRT_UPGRADE_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "invoices" (
    "id" SERIAL NOT NULL,
    "customer_id" TEXT NOT NULL,
    "amount" INTEGER NOT NULL,
    "status" TEXT,
    "date" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "invoices_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "score_sistema" (
    "id" SERIAL NOT NULL,
    "cartao" TEXT NOT NULL,
    "nrcontacartao" TEXT NOT NULL,
    "mci" TEXT NOT NULL,
    "cep" TEXT,
    "cepanterior" TEXT,
    "cidadeatual" TEXT,
    "cidadeanterior" TEXT,
    "bairro" TEXT,
    "logradouro" TEXT,
    "dataemissao" TEXT,
    "uf" TEXT,
    "uf_anterior" TEXT,
    "tipoarquivo" TEXT NOT NULL,
    "regioesfavelas" TEXT,
    "regioescorreios" TEXT,
    "total" INTEGER,
    "status" TEXT,
    "parametrizado" TEXT,
    "idade" INTEGER,
    "limiteconta" INTEGER,
    "createdBy" TEXT,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "dtprocessamento" TIMESTAMP(3),
    "motivopedido" TEXT,
    "entrega" TEXT,
    "data_ativacao" TIMESTAMP(3),
    "descricao_modalidade" TEXT,
    "canal_solicitacao" TEXT,
    "canal_entrada" TEXT,
    "alteracao_endereco_emissao_plastico" INTEGER,

    CONSTRAINT "score_sistema_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "User" (
    "id" SERIAL NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT,
    "pass" TEXT,
    "createdBy" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cidades_lista_negra" (
    "id" SERIAL NOT NULL,
    "cidade" TEXT NOT NULL,
    "createdBy" TEXT,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "cidades_lista_negra_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "loggin" (
    "id" SERIAL NOT NULL,
    "user" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "pageCode" INTEGER NOT NULL,
    "processName" TEXT NOT NULL,
    "logged" BOOLEAN NOT NULL,
    "accessAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "accessEnd" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "loggin_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ATIVIDADES_codigo_key" ON "ATIVIDADES"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "MUNICIPIOSBIFRONTEIRA_cep_key" ON "MUNICIPIOSBIFRONTEIRA"("cep");

-- CreateIndex
CREATE UNIQUE INDEX "MUNICIPIOSFRONTEIRA_cep_key" ON "MUNICIPIOSFRONTEIRA"("cep");

-- CreateIndex
CREATE UNIQUE INDEX "NACIONALIDADES_nacionalidade_key" ON "NACIONALIDADES"("nacionalidade");

-- CreateIndex
CREATE UNIQUE INDEX "PROFISSOES_profissao_key" ON "PROFISSOES"("profissao");

-- CreateIndex
CREATE UNIQUE INDEX "REGIOESAEROPORTOS_cep_key" ON "REGIOESAEROPORTOS"("cep");

-- CreateIndex
CREATE UNIQUE INDEX "REGIOESPORTOS_cep_key" ON "REGIOESPORTOS"("cep");

-- CreateIndex
CREATE UNIQUE INDEX "RESTRICOESCORREIOS_cepinicial_key" ON "RESTRICOESCORREIOS"("cepinicial");

-- CreateIndex
CREATE UNIQUE INDEX "RESTRICOESCORREIOS_cepfinal_key" ON "RESTRICOESCORREIOS"("cepfinal");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "cidades_lista_negra_cidade_key" ON "cidades_lista_negra"("cidade");

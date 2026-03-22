-- CreateTable
CREATE TABLE "configurations" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(190) NOT NULL,
    "value" TEXT,
    "description" TEXT,

    CONSTRAINT "configurations_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "configurations_name_key" ON "configurations"("name");

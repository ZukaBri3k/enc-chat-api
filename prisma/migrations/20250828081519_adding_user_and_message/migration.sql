-- CreateTable
CREATE TABLE "public"."User" (
    "number" TEXT NOT NULL,
    "public_key" TEXT NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("number")
);

-- CreateTable
CREATE TABLE "public"."Message" (
    "id" TEXT NOT NULL,
    "msg" TEXT NOT NULL,
    "number" TEXT NOT NULL,

    CONSTRAINT "Message_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_public_key_key" ON "public"."User"("public_key");

-- CreateIndex
CREATE UNIQUE INDEX "Message_number_key" ON "public"."Message"("number");

-- AddForeignKey
ALTER TABLE "public"."Message" ADD CONSTRAINT "Message_number_fkey" FOREIGN KEY ("number") REFERENCES "public"."User"("number") ON DELETE RESTRICT ON UPDATE CASCADE;

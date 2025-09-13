-- CreateTable
CREATE TABLE "public"."User" (
    "id" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "password" TEXT NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Student" (
    "id" SERIAL NOT NULL,
    "course" TEXT,
    "branch" TEXT,
    "department" TEXT,
    "admissionType" TEXT,
    "studentName" TEXT,
    "fatherName" TEXT,
    "motherName" TEXT,
    "rollNo" TEXT,
    "currentSemester" TEXT,
    "session" TEXT,
    "admissionStatus" TEXT,
    "studentMobile" TEXT,
    "fatherMobile" TEXT,
    "motherMobile" TEXT,
    "address" TEXT,
    "category" TEXT,
    "gender" TEXT,
    "district" TEXT,
    "state" TEXT,
    "email" TEXT,
    "bloodGroup" TEXT,
    "dob" TEXT,
    "dateOfAdmission" TEXT,
    "teamMember" TEXT,
    "remarks" TEXT,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Student_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_username_key" ON "public"."User"("username");

-- CreateIndex
CREATE UNIQUE INDEX "Student_rollNo_key" ON "public"."Student"("rollNo");

-- CreateIndex
CREATE UNIQUE INDEX "Student_email_key" ON "public"."Student"("email");

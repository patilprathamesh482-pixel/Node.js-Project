import { prisma } from "../config/prisma";
import { Prisma, Student } from "@prisma/client";

class StudentRepository {
  public async getStudentByEmail(email: string): Promise<Student | null> {
    return prisma.student.findFirst({
      where: {
        email,
        isDeleted: false
      }
    });
  }

  public async createStudent(data: Prisma.StudentCreateInput): Promise<Student> {
    return prisma.student.create({
      data
    });
  }

  public async getStudents(
    where: Prisma.StudentWhereInput,
    skip: number,
    take: number
  ): Promise<Student[]> {
    return prisma.student.findMany({
      where: {
        AND: [
          where,
          {
            isDeleted: false
          }
        ]
      },
      skip,
      take
    });
  }

  public async countStudents(where: Prisma.StudentWhereInput): Promise<number> {
    return prisma.student.count({
      where: {
        AND: [
          where,
          {
            isDeleted: false
          }
        ]
      }
    });
  }

  public async getStudentById(id: string): Promise<Student | null> {
    return prisma.student.findFirst({
      where: {
        id,
        isDeleted: false
      }
    });
  }

  public async updateStudent(
    id: string,
    data: Prisma.StudentUpdateInput
  ): Promise<Student> {
    return prisma.student.update({
      where: { id },
      data
    });
  }

  public async deleteStudent(id: string): Promise<Student> {
    return prisma.student.update({
      where: { id },
      data: {
        isDeleted: true,
        deletedAt: new Date()
      }
    });
  }
}

export const studentRepository = new StudentRepository();

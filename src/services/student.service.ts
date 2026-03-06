import { studentRepository } from "../repositories/student.repository";
import { Prisma, Student } from "@prisma/client";
import { studentValidator } from "../validations/student.validation";
import { ApiError } from "../utils/ApiError";
import {
  CreateStudentModel,
  GetStudentsModel,
  GetStudentsResponseModel,
  UpdateStudentModel
} from "../models/student.model";

class StudentService {
  public async createStudent(payload: CreateStudentModel): Promise<Student> {
    const data = studentValidator.validateCreatePayload(payload);
    const existingStudent = await studentRepository.getStudentByEmail(data.email);

    studentValidator.validateDuplicateEmail(existingStudent);

    return studentRepository.createStudent(data);
  }

  public async getStudents(params: GetStudentsModel): Promise<GetStudentsResponseModel> {
    const { page, limit, search } = params;
    const skip = (page - 1) * limit;

    const where: Prisma.StudentWhereInput = search
      ? {
          OR: [
            {
              name: {
                contains: search,
                mode: "insensitive"
              }
            },
            {
              email: {
                contains: search,
                mode: "insensitive"
              }
            },
            {
              parentName: {
                contains: search,
                mode: "insensitive"
              }
            }
          ]
        }
      : {};

    const data = await studentRepository.getStudents(where, skip, limit);

    const total = await studentRepository.countStudents(where);

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      }
    };
  }

  public async getStudentById(id: string): Promise<Student | null> {
    const validId = studentValidator.validateStudentId(id);

    return studentRepository.getStudentById(validId);
  }

  public async updateStudent(id: string, data: UpdateStudentModel): Promise<Student> {
    const validId = studentValidator.validateStudentId(id);
    const payload = studentValidator.validateUpdatePayload(data);
    const existingStudent = await studentRepository.getStudentById(validId);

    if (!existingStudent) {
      throw new ApiError(404, "Student not found");
    }

    if (payload.email) {
      const existingStudentWithEmail = await studentRepository.getStudentByEmail(payload.email);

      studentValidator.validateDuplicateEmail(existingStudentWithEmail, validId);
    }

    return studentRepository.updateStudent(validId, payload);
  }

  public async deleteStudent(id: string): Promise<Student> {
    const validId = studentValidator.validateStudentId(id);
    const existingStudent = await studentRepository.getStudentById(validId);

    if (!existingStudent) {
      throw new ApiError(404, "Student not found");
    }

    return studentRepository.deleteStudent(validId);
  }
}

export const studentService = new StudentService();

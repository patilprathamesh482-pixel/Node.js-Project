import { Student } from "@prisma/client";

export interface CreateStudentModel {
  name: string;
  email: string;
  age: number;
  parentName: string;
}

export interface UpdateStudentModel {
  name?: string;
  email?: string;
  age?: number;
  parentName?: string;
}

export interface GetStudentsModel {
  page: number;
  limit: number;
  search?: string;
}

export interface GetStudentsResponseModel {
  data: Student[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

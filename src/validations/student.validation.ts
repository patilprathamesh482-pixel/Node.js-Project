import { z } from "zod";
import { ApiError } from "../utils/ApiError";
import { Student } from "@prisma/client";
import {
  CreateStudentModel,
  UpdateStudentModel
} from "../models/student.model";

class StudentValidator {
  private studentIdSchema = z.string().uuid("Invalid student id");

  private createStudentSchema = z.object({
    name: z.string().min(1, "Name is required").max(50, "Name must be at most 50 characters"),
    email: z.string().email("Valid email is required").max(50, "Email must be at most 50 characters"),
    age: z.number({
      invalid_type_error: "Age must be a number"
    }).int("Age must be an integer").nonnegative("Age must be >= 0").max(999, "Age must be at most 3 digits"),
    parentName: z.string().min(1, "Parent name is required").max(50, "Parent name must be at most 50 characters")
  });

  private updateStudentSchema = z.object({
    name: z.string().min(1, "Name is required").max(50, "Name must be at most 50 characters").optional(),
    email: z.string().email("Valid email is required").max(50, "Email must be at most 50 characters").optional(),
    age: z.number({
      invalid_type_error: "Age must be a number"
    }).int("Age must be an integer").nonnegative("Age must be >= 0").max(999, "Age must be at most 3 digits").optional(),
    parentName: z.string().min(1, "Parent name is required").max(50, "Parent name must be at most 50 characters").optional()
  });

  private throwValidationError(error: z.ZodError): never {
    const message = error.issues.map((issue) => issue.message).join(", ");
    throw new ApiError(400, message || "Invalid request payload");
  }

  public validateCreatePayload(payload: unknown): CreateStudentModel {
    const result = this.createStudentSchema.safeParse(payload);

    if (!result.success) {
      this.throwValidationError(result.error);
    }

    return result.data;
  }

  public validateUpdatePayload(payload: unknown): UpdateStudentModel {
    const result = this.updateStudentSchema.safeParse(payload);

    if (!result.success) {
      this.throwValidationError(result.error);
    }

    return result.data;
  }

  public validateDuplicateEmail(
    existingStudent: Student | null,
    currentStudentId?: string
  ) {
    if (!existingStudent) {
      return;
    }

    if (
      currentStudentId === undefined ||
      existingStudent.id !== currentStudentId
    ) {
      throw new ApiError(409, "Email already exists");
    }
  }

  public validateStudentId(id: string): string {
    const result = this.studentIdSchema.safeParse(id);

    if (!result.success) {
      this.throwValidationError(result.error);
    }

    return result.data;
  }
}

export const studentValidator = new StudentValidator();

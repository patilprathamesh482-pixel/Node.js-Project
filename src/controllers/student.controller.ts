import { NextFunction, Request, Response } from "express";
import { studentService } from "../services/student.service";

export const createStudent = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {

  try {
    const result = await studentService.createStudent(req.body);

    res.json(result);
  } catch (error) {
    next(error);
  }

};

export const getStudents = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {

  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const search = req.query.search as string;

    const result = await studentService.getStudents({
      page,
      limit,
      search
    });

    res.json(result);
  } catch (error) {
    next(error);
  }

};

export const getStudent = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {

  try {
    const id = req.params.id;

    const result = await studentService.getStudentById(id);

    res.json(result);
  } catch (error) {
    next(error);
  }

};

export const updateStudent = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {

  try {
    const id = req.params.id;

    const result = await studentService.updateStudent(
      id,
      req.body
    );

    res.json(result);
  } catch (error) {
    next(error);
  }

};

export const deleteStudent = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {

  try {
    const id = req.params.id;

    await studentService.deleteStudent(id);

    res.json({
      message: "Student deleted"
    });
  } catch (error) {
    next(error);
  }

};

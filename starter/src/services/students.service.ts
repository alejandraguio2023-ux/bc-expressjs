// ============================================
// SERVICE — Lógica de negocio
// Dominio: Jardín Infantil Privado
// ============================================

import {
  CreateStudentDto,
  UpdateStudentDto,
  Student,
  PaginatedResponse,
  PaginationParams,
  AppError,
} from '../types';

import * as repo from '../repositories/students.repository';

export async function findAll(
  params: PaginationParams,
): Promise<PaginatedResponse<Student>> {
  const { page, limit } = params;

  if (
    !Number.isInteger(page) ||
    page < 1 ||
    !Number.isInteger(limit) ||
    limit < 1
  ) {
    throw new AppError(
      400,
      'page and limit must be positive integers',
    );
  }

  const all = await repo.findAll();

  const start = (page - 1) * limit;

  const data = all.slice(start, start + limit);

  return {
    data,
    total: all.length,
    page,
    limit,
  };
}

export async function findById(
  id: number,
): Promise<Student | undefined> {
  return repo.findById(id);
}

export async function create(
  input: unknown,
): Promise<Student> {
  const dto = toCreateStudentDto(input);

  if (!dto.fullName.trim()) {
     throw new AppError(400, 'Student fullName is required');
  }

  if (
    !Number.isInteger(dto.age) ||
    dto.age < 2 ||
    dto.age > 6
  ) {
     throw new AppError(
      400,
      'Student age must be an integer between 2 and 6',
    );
  }

  if (!dto.classroom?.trim()) {
     throw new AppError(400, 'Student classroom is required');
  }

  if (!dto.guardianName?.trim()) {
     throw new AppError(400, 'Student guardianName is required');
  }

  return repo.create(dto);
}

export async function update(
  id: number,
  input: unknown,
): Promise<Student | undefined> {
  const dto = toUpdateStudentDto(input);

  const exists = await repo.findById(id);

  if (!exists) {
    return undefined;
  }

  if (
    dto.fullName !== undefined &&
    !dto.fullName.trim()
  ) {
      throw new AppError(
        400,
      'Student fullName cannot be empty',
    );
  }

  if (
    dto.age !== undefined &&
    (!Number.isInteger(dto.age) ||
      dto.age < 2 ||
      dto.age > 6)
  ) {
      throw new AppError(
        400,
      'Student age must be an integer between 2 and 6',
    );
  }

  if (
    dto.classroom !== undefined &&
    !dto.classroom.trim()
  ) {
      throw new AppError(
        400,
      'Student classroom cannot be empty',
    );
  }

  if (
    dto.guardianName !== undefined &&
    !dto.guardianName.trim()
  ) {
      throw new AppError(
        400,
      'Student guardianName cannot be empty',
    );
  }

  return repo.update(id, dto);
}

function toCreateStudentDto(input: unknown): CreateStudentDto {
  if (!isRecord(input)) {
    throw new AppError(400, 'Request body must be an object');
  }

  assertAllowedKeys(input, [
    'fullName',
    'age',
    'classroom',
    'guardianName',
    'active',
  ]);

  if (
    typeof input.fullName !== 'string' ||
    typeof input.age !== 'number' ||
    typeof input.classroom !== 'string' ||
    typeof input.guardianName !== 'string' ||
    typeof input.active !== 'boolean'
  ) {
    throw new AppError(400, 'Invalid student fields');
  }

  return {
    fullName: input.fullName,
    age: input.age,
    classroom: input.classroom,
    guardianName: input.guardianName,
    active: input.active,
  };
}

function toUpdateStudentDto(input: unknown): UpdateStudentDto {
  if (!isRecord(input)) {
    throw new AppError(400, 'Request body must be an object');
  }

  assertAllowedKeys(input, [
    'fullName',
    'age',
    'classroom',
    'guardianName',
    'active',
  ]);

  if (
    (input.fullName !== undefined && typeof input.fullName !== 'string') ||
    (input.age !== undefined && typeof input.age !== 'number') ||
    (input.classroom !== undefined && typeof input.classroom !== 'string') ||
    (input.guardianName !== undefined && typeof input.guardianName !== 'string') ||
    (input.active !== undefined && typeof input.active !== 'boolean')
  ) {
    throw new AppError(400, 'Invalid student fields');
  }

  return {
    ...(input.fullName !== undefined && { fullName: input.fullName }),
    ...(input.age !== undefined && { age: input.age }),
    ...(input.classroom !== undefined && { classroom: input.classroom }),
    ...(input.guardianName !== undefined && {
      guardianName: input.guardianName,
    }),
    ...(input.active !== undefined && { active: input.active }),
  };
}

function isRecord(input: unknown): input is Record<string, unknown> {
  return typeof input === 'object' && input !== null && !Array.isArray(input);
}

function assertAllowedKeys(
  input: Record<string, unknown>,
  allowedKeys: string[],
): void {
  if (Object.keys(input).some((key) => !allowedKeys.includes(key))) {
    throw new AppError(400, 'Request contains unsupported fields');
  }
}

export async function remove(id: number): Promise<boolean> {
  const exists = await repo.findById(id);

  if (!exists) {
    return false;
  }

  return repo.remove(id);
}
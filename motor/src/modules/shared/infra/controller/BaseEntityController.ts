import {
  DefaultValuePipe,
  Inject,
  Injectable,
  ParseIntPipe,
  Query,
  Res,
} from "@nestjs/common";
import { BaseRepository } from "@shared/core/base.repository";
import { Response } from "express";
import { BaseController } from "./BaseController";

@Injectable()
export abstract class BaseEntityController extends BaseController {
  constructor(
    @Inject(BaseRepository)
    protected baseRepo: BaseRepository
  ) {
    super();
  }

  protected async paginated(
    @Res() res: Response,
    @Query("page", new DefaultValuePipe(1), ParseIntPipe) page = 1,
    @Query("limit", new DefaultValuePipe(10), ParseIntPipe) limit = 10,
    @Query("relations", new DefaultValuePipe({})) relations: string
  ) {
    const isEmpty = relations && relations.length > 0;
    const where = isEmpty ? JSON.parse(relations) : {};

    this.baseRepo
      .paginate({
        ...where,
        options: { page, limit },
      })
      .then((result) => {
        this.ok(res, result);
      })
      .catch((err) => {
        this.handleAppError(res, err);
      });
  }

  async findById(
    @Res() res: Response,
    @Query("id", new DefaultValuePipe("")) id: string,
    @Query("include", new DefaultValuePipe({})) include: string
  ) {
    if (!id) return this.ok(res, {});

    const isEmpty = include && include.length > 0;
    const includeParam = isEmpty ? JSON.parse(include) : undefined;

    this.baseRepo
      .findUnique({
        where: {
          id,
        },
        include: includeParam,
      })
      .then((result) => {
        this.ok(res, result || {});
      })
      .catch((err) => {
        this.handleAppError(res, err);
      });
  }

  async findOne(
    @Res() res: Response,
    @Query("relations", new DefaultValuePipe({})) relations: string
  ) {
    const isEmpty = relations && relations.length > 0;
    const params = isEmpty ? JSON.parse(relations) : {};
    this.baseRepo
      .findFirst({ ...params })
      .then((result) => {
        this.ok(res, result || {});
      })
      .catch((err) => {
        this.handleAppError(res, err);
      });
  }

  async findAll(
    @Res() res: Response,
    @Query("relations", new DefaultValuePipe({})) relations: string
  ) {
    const isEmpty = relations && relations.length > 0;
    const where = isEmpty ? JSON.parse(relations) : {};
    this.baseRepo
      .findAll({ ...where })
      .then((result) => {
        this.ok(res, result || {});
      })
      .catch((err) => {
        this.handleAppError(res, err);
      });
  }

  async count(
    @Res() res: Response,
    @Query("relations", new DefaultValuePipe({})) relations: string
  ) {
    const isEmpty = relations && relations.length > 0;
    const where = isEmpty ? JSON.parse(relations) : {};
    this.baseRepo
      .count({ ...where })
      .then((result) => {
        this.ok(res, { count: 0 });
      })
      .catch((err) => {
        this.handleAppError(res, err);
      });
  }
}

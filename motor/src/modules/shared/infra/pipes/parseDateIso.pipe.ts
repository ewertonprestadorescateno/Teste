import { PipeTransform, Injectable } from "@nestjs/common";
import { DateUtils } from "@shared/utils/DateUtils";

@Injectable()
export class ParseDateIsoPipe implements PipeTransform {
  transform(value: any) {
    return value ? DateUtils.convertIsoStringToDate(value) : null;
  }
}

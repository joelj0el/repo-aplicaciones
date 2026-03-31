import { Type } from 'class-transformer';
import { IsNumber } from 'class-validator';

export class AttachmentDto {
  @Type(() => Number)
  @IsNumber()
  note_id: number;
}

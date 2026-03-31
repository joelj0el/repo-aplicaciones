import { IsBoolean, IsNumber, IsOptional } from "class-validator";

export class RecordatorioDto {
    @IsOptional()
    @IsNumber()
    id?: number;

    @IsNumber()
    note_id: number;

    @IsOptional()
    @IsBoolean()
    activo?: boolean;
}

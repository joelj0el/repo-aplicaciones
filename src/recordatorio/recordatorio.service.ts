import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Note } from 'src/note/model/note.model';
import { Repository } from 'typeorm';
import { RecordatorioDto } from './dto/recordatorio.dto';
import { Recordatorio } from './model/recordatorio.model';

@Injectable()
export class RecordatorioService {
    constructor(
        @InjectRepository(Recordatorio)
        private readonly repository: Repository<Recordatorio>,
    ) {}

    getAll(): Promise<Recordatorio[]> {
        return this.repository.find({
            relations: ['note'],
        });
    }

    getById(id: number): Promise<Recordatorio | null> {
        return this.repository.findOne({
            where: { id },
            relations: ['note'],
        });
    }

    async save(data: RecordatorioDto): Promise<string> {
        const payload = {
            note: { id: data.note_id } as Note,
            activo: data.activo ?? true,
        };

        if (data.id != undefined && data.id != null && data.id != 0) {
            const current = await this.repository.findOneBy({ id: data.id });
            if (!current) throw new Error(`Entidad con id ${data.id} no encontrado`);

            await this.repository.save({
                id: data.id,
                ...payload,
            });

            return 'Se actualizo correctamente!!!';
        }

        const entity = this.repository.create(payload);
        await this.repository.save(entity);
        return 'Se guardo correctamente!!!';
    }

    async delete(id: number): Promise<string> {
        const data = await this.findById(id);
        if (!data) throw new Error(`Entidad con id ${id} no encontrado`);

        await this.repository.delete({ id });
        return 'Se elimino correctamente!!!';
    }

    async findById(id: number): Promise<Recordatorio> {
        const entity = await this.repository.findOne({
            where: { id },
            relations: ['note'],
        });

        if (!entity) throw new Error(`Entidad con id ${id} no encontrado`);

        return entity;
    }
}

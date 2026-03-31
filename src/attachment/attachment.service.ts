import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Note } from 'src/note/model/note.model';
import { Repository } from 'typeorm';
import { Attachment } from './model/attachment.model';

type UploadedBinaryFile = {
    originalname: string;
    mimetype: string;
    size: number;
    buffer: Buffer;
};

@Injectable()
export class AttachmentService {
    constructor(
        @InjectRepository(Attachment)
        private readonly repository: Repository<Attachment>,
    ) {}

    getAll(): Promise<Attachment[]> {
        return this.repository.find({
            relations: ['note'],
        });
    }

    getById(id: number): Promise<Attachment | null> {
        return this.repository.findOne({
            where: { id },
            relations: ['note'],
        });
    }

    async save(
        note_id: number,
        file: UploadedBinaryFile,
    ): Promise<{ message: string; id: number }> {
        if (!file) throw new Error('Debe adjuntar un archivo');
        if (!note_id) throw new Error('Debe enviar note_id');

        const entity = this.repository.create({
            note: { id: Number(note_id) } as Note,
            file_name: file.originalname,
            file_type: file.mimetype,
            file_size: file.size,
            file_data: file.buffer,
        });

        const saved = await this.repository.save(entity);
        return {
            message: 'Se guardo correctamente!!!',
            id: saved.id,
        };
    }

    async delete(id: number): Promise<string> {
        const data = await this.findById(id);
        if (!data) throw new Error(`Entidad con id ${id} no encontrado`);

        await this.repository.delete({ id });
        return 'Se elimino correctamente!!!';
    }

    async findById(id: number): Promise<Attachment> {
        const entity = await this.repository.findOne({
            where: { id },
            relations: ['note'],
        });

        if (!entity) throw new Error(`Entidad con id ${id} no encontrado`);

        return entity;
    }
}

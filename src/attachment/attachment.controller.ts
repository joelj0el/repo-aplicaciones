import {
Body,
Controller,
Param,
ParseIntPipe,
Post,
UploadedFile,
UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { AttachmentDto } from './dto/attachment.dto';
import { AttachmentService } from './attachment.service';

type UploadedBinaryFile = {
originalname: string;
mimetype: string;
size: number;
buffer: Buffer;
};

@Controller('attachment')
export class AttachmentController {
constructor(private readonly service: AttachmentService) {}

@Post('getall')
getAll() {
    return this.service.getAll();
}

@Post('getbyid/:id')
getById(@Param('id', ParseIntPipe) id: number) {
    return this.service.getById(id);
}

@Post('save')
@UseInterceptors(FileInterceptor('file'))
async save(@Body() data: AttachmentDto, @UploadedFile() file: UploadedBinaryFile) {
    return await this.service.save(data.note_id, file);
}

@Post('delete/:id')
async delete(@Param('id', ParseIntPipe) id: number) {
    return await this.service.delete(id);
}
}

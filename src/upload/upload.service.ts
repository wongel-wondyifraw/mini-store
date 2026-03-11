import { Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class UploadService {

    getFileUrl(folder: string , file: Express.Multer.File): string {
        if(!file) throw new BadRequestException('No file uploaded');
        return `/${folder}/${file.filename}`;
    }
}

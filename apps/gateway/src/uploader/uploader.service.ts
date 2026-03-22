import { BadRequestException, Injectable } from '@nestjs/common';
import { uploadFileToS3 } from 'libs/common/integrations/s3/index.service';
//import { S3Service } from 'libs/common/integrations/s3/s3.service';
import { PrismaService } from 'libs/common/prisma/prisma.service';
import { createFileKey } from 'libs/utils/helpers';
import { BadRequestResponse } from 'libs/utils/response.util';

@Injectable()
export class UploaderService {
  constructor(
    private prisma: PrismaService,
    //private s3Service: S3Service,
  ) {}

  async create(file: Express.Multer.File): Promise<any> {
    console.log(file);
    if (!file) {
      throw BadRequestResponse('File to upload is required');
    }

    try {
      const postKey = await createFileKey(file, process.env.NODE_ENV);
      //const uploadResult = await this.s3Service.uploadToBucket(file.buffer, postKey, file.mimetype);
       const  uploadResult = await uploadFileToS3(file.buffer, postKey);
       console.log(uploadResult);

       return {
        fileUrl: uploadResult
      };
    } catch (error: any) {
      console.error('Upload error:', error.message);
      throw BadRequestResponse('Upload was not successful');
    }
  }
}
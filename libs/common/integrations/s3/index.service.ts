import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';

const bucketName = process.env.S3_BUCKET;
const region = process.env.AWS_REGION;

// Initialize the S3 client
const s3Client = new S3Client({
  region: process.env.AWS_REGION,
});

// Function to upload a file to S3 and generate a public URL
export const uploadFileToS3 = async (fileStream: Buffer, key: string) => {
  try {
    //const fileStream = fs.createReadStream(filePath);
    const uploadParams = {
      Bucket: bucketName,
      Key: key, // S3 object key
      Body: fileStream,
    };

    const command = new PutObjectCommand(uploadParams);
    await s3Client.send(command);

    // Use the region from the s3Client configuration
    // Construct the correct public URL
    const publicUrl = `https://${bucketName}.s3.${region}.amazonaws.com/${key}`;
    return publicUrl;
  } catch (err) {
    console.error('Error uploading file:', err);
    throw err;
  }
};

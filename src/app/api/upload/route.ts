import { s3 } from "@/lib/s3";
import { getFileUrl } from "@/lib/utils";
import { PutObjectCommand } from "@aws-sdk/client-s3";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const file = formData.get("file") as File;

    if (!file) {
      return Response.json(
        {
          success: false,
          message: "File missing",
        },
        { status: 400 },
      );
    }

    const bytes = await file.arrayBuffer();

    const buffer = Buffer.from(bytes);

    const fileName = `${Date.now()}-${file.name}`;

    const key = `uploads/${fileName}`;

    await s3.send(
      new PutObjectCommand({
        Bucket: process.env.S3_BUCKET!,
        Key: key,
        Body: buffer,
        ContentType: file.type,
      }),
    );

    const fileUrl = getFileUrl(key);

    return Response.json({
      success: true,
      key,
      fileUrl,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        message: "Upload failed",
      },
      { status: 500 },
    );
  }
}

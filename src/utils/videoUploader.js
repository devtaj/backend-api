import { v2 as cloudinary } from "cloudinary";

async function uploadVideo(files) {
  const uploaded = [];

  for (const file of files) {
    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder: "tajpuriya-samaj/videos",
            resource_type: "video",
            allowed_formats: ["mp4", "mov", "avi", "mkv", "webm"],
          },
          (error, data) => {
            if (error) return reject(error);
            resolve(data);
          }
        )
        .end(file.buffer);
    });
    uploaded.push(result);
  }

  return uploaded;
}

export default uploadVideo;

import { v2 as cloudinary } from 'cloudinary';
import { env } from '../../config/env.js';

cloudinary.config({
  cloud_name: env.cloudinary.cloudName,
  api_key: env.cloudinary.apiKey,
  api_secret: env.cloudinary.apiSecret,
  secure: true,
});

export const save = (buffer) =>
  new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream({ folder: 'my-go-to-place', resource_type: 'image' }, (error, result) =>
        error ? reject(error) : resolve({ url: result.secure_url, publicId: result.public_id }))
      .end(buffer);
  });

export const remove = (publicId) => cloudinary.uploader.destroy(publicId);

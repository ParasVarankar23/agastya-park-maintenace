import { v2 as cloudinary } from "cloudinary";

// =========================================
// CLOUDINARY CONFIG
// =========================================

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

// =========================================
// UPLOAD FILE
// =========================================

export const uploadToCloudinary = (
    buffer,
    fileName = "upload",
    mimeType = "application/octet-stream",
    folder = "agastya-park"
) => {

    return new Promise((resolve, reject) => {

        const stream = cloudinary.uploader.upload_stream(
            {
                folder,
                public_id: fileName.replace(/\.[^/.]+$/, ""),
                overwrite: true,
                resource_type:
                    mimeType === "application/pdf"
                        ? "raw"
                        : mimeType.startsWith("image/")
                        ? "image"
                        : "auto",
            },
            (error, result) => {

                if (error) {
                    return reject(error);
                }

                resolve(result);

            }
        );

        stream.end(buffer);

    });

};

// =========================================
// SHORTCUTS
// =========================================

export const uploadImage = (buffer, fileName, folder = "agastya-park/images") =>
    uploadToCloudinary(buffer, fileName, "image/png", folder);

export const uploadPDF = (buffer, fileName, folder = "agastya-park/receipts") =>
    uploadToCloudinary(buffer, fileName, "application/pdf", folder);

// =========================================
// DELETE FILE
// =========================================

export const deleteFromCloudinary = async (
    publicId,
    resourceType = "image"
) => {

    return await cloudinary.uploader.destroy(publicId, {
        resource_type: resourceType,
    });

};

export const deleteImage = (publicId) =>
    deleteFromCloudinary(publicId, "image");

export const deletePDF = (publicId) =>
    deleteFromCloudinary(publicId, "raw");
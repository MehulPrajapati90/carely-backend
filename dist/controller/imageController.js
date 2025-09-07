import { v2 as cloudinary } from "cloudinary";
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME || "",
    api_key: process.env.CLOUDINARY_API_KEY || "",
    api_secret: process.env.CLOUDINARY_API_SECRET || "",
    timeout: 60000,
});
export const upload = async (req, res) => {
    try {
        const file = req.file;
        if (!file) {
            return res.status(400).json({
                success: false,
                message: "No file uploaded",
            });
        }
        if (!file.mimetype.startsWith("image/")) {
            return res.status(400).json({
                success: false,
                message: "Only image files are allowed",
            });
        }
        const fileStr = `data:${file.mimetype};base64,${file.buffer.toString("base64")}`;
        const uploadResult = await cloudinary.uploader.upload(fileStr, {
            resource_type: "image",
            folder: "campaigns",
            transformation: [
                { width: 1200, crop: "limit" },
                { fetch_format: "auto", quality: "auto" },
            ],
        });
        const optimizedUrl = cloudinary.url(uploadResult.public_id, {
            fetch_format: "auto",
            quality: "auto",
        });
        return res.status(200).json({
            success: true,
            image: optimizedUrl,
            message: "Image uploaded successfully!",
        });
    }
    catch (e) {
        console.error("Upload error:", e.message || e);
        return res.status(500).json({
            success: false,
            message: "Error uploading image",
            error: e.message || e,
        });
    }
};
//# sourceMappingURL=imageController.js.map
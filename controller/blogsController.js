const Blogs = require("../model/blogsSchema");
const catchAsyncError = require("../middleware/asyncPromise");
const cloudinary = require("cloudinary");
const streamifier = require("streamifier");


exports.getAllBlogs = catchAsyncError(async (req, res, next) => {
    await res.status(200).json({
      message: "Route Is Working Fine",
    });
});

exports.createBlogs = async (req,res,next) =>{
    try{
      const { title, slug, content, author, status, tags } = req.body;

      //   if multiple images -> req.files
      let featuredImage = [];
      // Check if files were uploaded
      if (!req.files || req.files.length === 0) {
        return res.status(400).json({
          success: false,
          message: "No files were uploaded.",
        });
      }

      let folderName = "blogs";

      if (req.files && req.files.length > 0) {
        console.log(" Uploaded Files:", req.files);

        // Upload all images to Cloudinary
        const uploadPromises = req.files.map((file) =>
          cloudinary.uploader.upload(file.path, {
            folder: "blogs",
            resource_type: "auto",
          })
        );

        // Wait for all uploads to finish
        const uploadResults = await Promise.all(uploadPromises);

        // Extract only Cloudinary URLs
        featuredImage = uploadResults.map((result) => result.secure_url);
      }

      const blog = await new Blogs({
        title: title,
        slug: slug,
        content: content,
        author: author,
        status: status,
        featuredImage: featuredImage,
        tags: tags,
      });

      blog.save();

      res.status(201).json({
        message: "Blog Created Successfully",
        blog,
      });
    }catch(error){
    console.log(error);
}
  
}
import { Controller, Post, UploadedFile, UploadedFiles, UseInterceptors } from "@nestjs/common";
import { FileInterceptor, FilesInterceptor } from "@nestjs/platform-express";
import { diskStorage } from "multer";
import { join, extname } from "path";

@Controller("upload")
export class UploadController {
    @Post("single")
    @UseInterceptors(
        FileInterceptor("file", {
            storage: diskStorage({
                destination: join(process.cwd(), "uploads"),
                filename(req, file, cb) {
                    const uniqueSufflex = `${file?.fieldname + "_" + Date.now()}`
                    const ext = extname(file.originalname)
                    cb(null, `${uniqueSufflex}${ext}`)
                },
            })
        })
    )
    singleFileUpload(@UploadedFile() file: Express.Multer.File) {
        return {
            message: "Successfully uploaded!",
            upload_url: `http://localhost:4001/uploads/${file.filename}`
        }
    }


    @Post("multiple")
    @UseInterceptors(
        FilesInterceptor("files", 10, {
            storage: diskStorage({
                destination: join(process.cwd(), "uploads"),
                filename(req, file, cb) {
                    const uniqueSufflex = `${file?.fieldname + "_" + Date.now()}`
                    const ext = extname(file.originalname)
                    cb(null, `${uniqueSufflex}${ext}`)
                },
            })
        })
    )
    multiple(@UploadedFiles() files: Express.Multer.File[]) {
        let result:string[] = []
        for(let file of files) {
            result.push(`http://localhost:4001/uploads/${file.filename}`)
        }
        
        return {
            message: "Successfully uploaded!",
            upload_url: result
        }
    }
}
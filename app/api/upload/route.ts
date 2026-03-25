import { NextResponse } from "next/server"
import cloudinary from "@/lib/cloudinary"

export async function POST(req: Request) {
  try {
    const formData = await req.formData()
    const file = formData.get("file") as File
    const previousAvatar = formData.get("previous_avatar_url") as string | null

    if (!file) return NextResponse.json({ error: "No file uploaded" }, { status: 400 })
    if (!file.type.startsWith("image/")) return NextResponse.json({ error: "Invalid file type" }, { status: 400 })
    if (file.size > 2 * 1024 * 1024) return NextResponse.json({ error: "File too large" }, { status: 400 })

    const buffer = Buffer.from(await file.arrayBuffer())

    // Upload via Cloudinary
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const result: any = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: "profiles" }, // optional folder
        (error, result) => {
          if (error) reject(error)
          else resolve(result)
        }
      )
      stream.end(buffer)
    })

    if (previousAvatar && previousAvatar !== result.secure_url) {
      try {
        // Extract public_id from URL
        const match = previousAvatar.match(/\/([^/]+)\.[a-zA-Z]+$/)
        if (match) {
          const publicId = `profiles/${match[1]}` // assuming folder "profiles"
          await cloudinary.uploader.destroy(publicId)
        }
      } catch (err) {
        console.error("Failed to delete previous avatar:", err)
      }
    }

    return NextResponse.json({ url: result.secure_url })

  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Upload failed" }, { status: 500 })
  }
}
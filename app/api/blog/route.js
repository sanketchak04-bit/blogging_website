
import { ConnectDB } from "@/lib/config/db"
import BlogModel from "@/lib/models/BlogModel"
import { writeFile } from 'fs/promises'
import { NextResponse } from "next/server"
import path from 'path'
const fs = require('fs')


//API endpoint to get all Blogs
export async function GET(request) {
    try {
        await ConnectDB();
        
        const blogId = request.nextUrl.searchParams.get('id');
        if (blogId) {
            const blog = await BlogModel.findById(blogId);
            if (!blog) {
                return NextResponse.json({ success: false, msg: 'Blog not found' }, { status: 404 });
            }
            return NextResponse.json({ success: true, blog });
        }
        else {
            const blogs = await BlogModel.find({});
            return NextResponse.json({ success: true, blogs });
        }
    } catch (err) {
        console.error('API /api/blog GET error:', err);
        return NextResponse.json({ success: false, error: err.message }, { status: 500 });
    }
}


//API Endpoint for uploading Blogs
export async function POST(request) {
    try {
        await ConnectDB();
        
        const formData = await request.formData();
        const timestamp = Date.now();
        const image = formData.get('image');
        
        if (!image) {
            return NextResponse.json({ success: false, msg: 'No image provided' }, { status: 400 });
        }
        
        const imageByteData = await image.arrayBuffer();
        const buffer = Buffer.from(imageByteData);
        const fileName = `${timestamp}_${image.name}`;
        const filePath = path.join(process.cwd(), 'public', fileName);
        await writeFile(filePath, buffer);
        const imgUrl = `/${fileName}`;

        const blogData = {
            title: `${formData.get('title')}`,
            description: `${formData.get('description')}`,
            category: `${formData.get('category')}`,
            author: `${formData.get('author')}`,
            image: `${imgUrl}`,
            authorImg: `${formData.get('authorImg')}`
        };

        const created = await BlogModel.create(blogData);
        console.log("Blog Saved", created._id);

        return NextResponse.json({ success: true, msg: 'Blog Added', blog: created }, { status: 201 });
    } catch (err) {
        console.error('API /api/blog POST error:', err);
        return NextResponse.json({ success: false, error: err.message }, { status: 500 });
    }
}

//Creating API endpoint to delete a blog
export async function DELETE(request) {
    const id = await request.nextUrl.searchParams.get('id');
    const blog = await BlogModel.findById(id);
    fs.unlink(`./public${blog.image}`, () => {});
    await BlogModel.findByIdAndDelete(id);
    return NextResponse.json({ success: true, msg: 'Blog Deleted' });
}
        

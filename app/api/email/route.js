import { ConnectDB } from "@/lib/config/db";
import EmailModel from "@/lib/models/EmailModel";
import { NextResponse } from "next/server";

export async function POST(request) {
    try {
        await ConnectDB();
        const formData = await request.formData();
        const emailData = {
            email: `${formData.get('email')}`,
        };
        const created = await EmailModel.create(emailData);
        return NextResponse.json({ success: true, msg: 'Email Subscribed', email: created }, { status: 201 });
    } catch (err) {
        console.error('API /api/email POST error:', err);
        return NextResponse.json({ success: false, error: err.message }, { status: 500 });
    }
}

export async function GET(request) {
    try {
        await ConnectDB();
        const emails = await EmailModel.find({}).sort({ createdAt: -1 });
        return NextResponse.json({ success: true, emails });
    } catch (err) {
        console.error('API /api/email GET error:', err);
        return NextResponse.json({ success: false, error: err.message }, { status: 500 });
    }
}

export async function DELETE(request) {
    const id = await request.nextUrl.searchParams.get('id');
    await EmailModel.findByIdAndDelete(id);
    return NextResponse.json({ success: true, msg: 'Email subscription deleted' });
}
import {connect} from "@/dbConfig/dbConfig";
import User from "@/models/userModels";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { sendEmail } from "@/helpers/mailer";




connect();


export async function POST(request: NextRequest) {
    try {
        const reqBody = await request.json() // this will give us the body of the request

        const {username, email, password} = reqBody;

        if (!username || !email || !password) {
            return NextResponse.json({
                message: "All fields are required"
            }, {
                status: 400
            });
        }

        // check if user already exists
        const user = await User.findOne({email: email});
        if (user) {
            return NextResponse.json({
                message: "User already exists"
            }, {
                status: 400
            });
        }

        //hash the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser =new User({
            username,
            email,
            password: hashedPassword
        })
        const savedUser = await newUser.save();
        console.log(savedUser);

        // send verification email

        await sendEmail({email, emailType: "VERIFY", userId: savedUser._id});
        
        return NextResponse.json({
            message: "User created successfully",
            success: true,
            savedUser
        });

    } catch (error : any) {
        return NextResponse.json({
            message: error.message},{
            status: 500
        });
    }
}
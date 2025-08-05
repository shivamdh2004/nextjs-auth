import { connect } from "@/dbConfig/dbConfig";
import User from "@/models/userModels";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

connect();

export async function POST(request: NextRequest) {
    try {
        
        const reqBody = await request.json(); // this will give us the body of the request

        const {email, password } = reqBody;

        // check if user already exists
        const user = await User.findOne({email})
        if( !user) {
            return NextResponse.json({
                message: "User not found"
            }, {
                status: 404
            });
        }

        //check if password is correct
        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) {
            return NextResponse.json({
                message: "Invalid credentials"
            }, {
                status: 401
            });
        }

        //create token data
        const tokenData = {
            id: user._id,
            email: user.email,
            username: user.username
        };

        //create token
        const token = await jwt.sign(tokenData, process.env.TOKEN_SECRET!,{expiresIn:"1d"});

        const responce = NextResponse.json({
            message: "Login successful",
            success: true,
        })
        responce.cookies.set("token",token,{
            httpOnly: true,
        })

        return responce;

    } catch (error:any) {
        return NextResponse.json({
            message: error.message
        }, {
            status: 500
        });
    }
}
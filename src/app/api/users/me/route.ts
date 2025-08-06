import { getDataFromToken } from "@/helpers/getDataFromToken";
import { NextRequest, NextResponse } from "next/server";
import User from "@/models/userModels";
import { connect } from "@/dbConfig/dbConfig";
import { get } from "http";

connect();

export async function GET(request: NextRequest) {
    try {
        const userId = await getDataFromToken(request); // This will throw an error if the token is invalid or expired
        const user  = await User.findById({_id : userId}).select("-password"); // Exclude password from the response
        return NextResponse.json({
            message: "User data retrieved successfully",
            success: true,
            user
        })

    } catch (error:any) {
        return NextResponse.json({
            message: error.message
        }, {
            status: 500
        });
    }
}
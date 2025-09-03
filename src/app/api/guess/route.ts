import { NextResponse, NextRequest } from "next/server";

export async function POST(req:Request) {
    const {userGuess} = await req.json();

    if (!userGuess || typeof userGuess !== "number") {
        return NextResponse.json({ message: "Invalid input" }, { status: 400 });
    }

    const randomNumber = Math.floor(Math.random() * 10) + 1;

    if(userGuess === randomNumber) {
        return NextResponse.json({ message: "🎉 Correct!", randomNumber });
    } 
    else {
        return NextResponse.json({ message: "❌ Wrong, try again!", randomNumber });
    }
    
}
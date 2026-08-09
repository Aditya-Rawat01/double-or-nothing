import { NextRequest, NextResponse } from "next/server";

const actions = ["init", "double", "cash"];
export async function POST(req: NextRequest) {
    const { action } = await req.json();

    if (typeof action != "string" || !actions.includes(action)) {
        return NextResponse.json(
            {
                msg: "Invalid request",
            },
            { status: 400 },
        );
    }

    if (action == "init") {
        // startGame()
        // start the game
    } else if (action == "double") {
        // double()
        // cntnue the game
    } else {
        // cashOut()
        // the person cashed out.
    }
}

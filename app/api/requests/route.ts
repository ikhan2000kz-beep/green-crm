import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const newRequest = await prisma.request.create({
      data: {
        name: body.name,
        phone: body.phone,
        address: body.address,
        comment: body.comment,
      },
    });

    return NextResponse.json(newRequest);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Ошибка сохранения заявки" },
      { status: 500 }
    );
  }
}
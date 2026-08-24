import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(_req: NextRequest, { params }: { params: { paymentId: string } }) {
  const payment = await prisma.payment.findUnique({ where: { id: params.paymentId } });
  if (!payment) {
    return NextResponse.json({ error: "תשלום לא נמצא" }, { status: 404 });
  }
  return NextResponse.json({ status: payment.status, resultId: payment.resultId });
}

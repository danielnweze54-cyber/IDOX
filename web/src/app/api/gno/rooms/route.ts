
import { connection, NextResponse } from "next/server";

const RPC_URL = "https://rpc.onyx.testnets.gno.land:443";

const ROOM_QUERY =
  "gno.land/r/g1stjpk272rj9nfsca8q7yzeesp7nfv0ysz08mne/idox_rooms_v3:json/room/board-1";

export async function GET() {
await connection();
  try {
    const queryData = Buffer.from(ROOM_QUERY).toString("base64");

    const response = await fetch(
      `${RPC_URL}/abci_query?path=%22vm%2Fqrender%22&data=${encodeURIComponent(queryData)}&prove=false`,
      {
        cache: "no-store",
        signal: AbortSignal.timeout(15000),
      }
    );

    if (!response.ok) {
      throw new Error(`Gno RPC returned HTTP ${response.status}`);
    }

    const result = await response.json();

    if (result.error) {
      throw new Error(result.error.message || "Gno RPC query failed");
    }

    const raw = result?.result?.response?.ResponseBase?.Data;

    if (!raw) {
      throw new Error("No room data returned from Gno.");
    }

    const decoded = Buffer.from(raw, "base64").toString("utf8");
    const room = JSON.parse(decoded);

    return NextResponse.json(room, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("IDOX Rooms API error:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unable to fetch IDOX room data.",
      },
      { status: 502 }
    );
  }
}


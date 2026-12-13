import { NextResponse } from "next/server";

const RPC_URL = "https://rpc.onyx.testnets.gno.land:443";

const PACKAGE_PATH =
  "gno.land/r/g1stjpk272rj9nfsca8q7yzeesp7nfv0ysz08mne/idox";

const ALLOWED_ROUTES = ["json/policy", "json/vaults"];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const route = searchParams.get("route");

  if (!route || !ALLOWED_ROUTES.includes(route)) {
    return NextResponse.json(
      { error: "Invalid or unsupported Gno route." },
      { status: 400 }
    );
  }

  try {
    const queryData = Buffer.from(
      `${PACKAGE_PATH}:${route}`
    ).toString("base64");

    const response = await fetch(RPC_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "abci_query",
        params: {
          path: "vm/qrender",
          data: queryData,
        },
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });

    if (!response.ok) {
      throw new Error(`Gno RPC returned HTTP ${response.status}`);
    }

    const result = await response.json();

    if (result.error) {
      throw new Error(result.error.message || "Gno RPC query failed");
    }

    const raw = result?.result?.response?.ResponseBase?.Data;

    if (!raw) {
      throw new Error("Empty response from Gno. The route may not be deployed yet.");
    }

    const decoded = Buffer.from(raw, "base64").toString("utf8");
    const data = JSON.parse(decoded);

    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("IDOX Gno API error:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unable to connect to Gno RPC.",
      },
      { status: 502 }
    );
  }
}

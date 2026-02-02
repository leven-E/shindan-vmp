import { NextRequest, NextResponse } from "next/server";

export const config = {
    matcher: ["/:path*"],
};

export function middleware(req: NextRequest) {
    // 本番環境（Vercel上）でのみBasic認証を有効化
    // ローカル開発中はパスワード入力を省略
    /*
    if (process.env.NODE_ENV !== "production") {
      return NextResponse.next();
    }
    */
    // ※ユーザー要望により「全世界公開のリスク制御」のため、
    // 環境変数が設定されている場合は環境を問わず（あるいは本番のみ）適用する実装にする。
    // ここではシンプルに「環境変数が設定されていれば有効」とする。

    const basicAuthUser = process.env.BASIC_AUTH_USER;
    const basicAuthPassword = process.env.BASIC_AUTH_PASSWORD;

    // 環境変数が設定されていない場合は認証をスキップ（開発環境など）
    if (!basicAuthUser || !basicAuthPassword) {
        return NextResponse.next();
    }

    const basicAuth = req.headers.get("authorization");

    if (basicAuth) {
        const authValue = basicAuth.split(" ")[1];
        const [user, pwd] = atob(authValue).split(":");

        if (user === basicAuthUser && pwd === basicAuthPassword) {
            return NextResponse.next();
        }
    }

    return new NextResponse("Authentication Required", {
        status: 401,
        headers: {
            "WWW-Authenticate": 'Basic realm="Secure Area"',
        },
    });
}

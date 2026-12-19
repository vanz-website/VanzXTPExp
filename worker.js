const CONFIG = {
  active: true,
  maintenance: false,
  expires: "2029-12-31",
  message: "SCRIPT ERROR/MAINTENANCE ‼️",
};

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return new Response("ok", {
        status: 200,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      });
    }

    const today = new Date().toISOString().slice(0, 10);
    const expiredByDate = CONFIG.expires && today > CONFIG.expires;
    const isAllowed =
      CONFIG.active === true &&
      CONFIG.maintenance === false &&
      !expiredByDate;

    const payload = {
      active: isAllowed,
      maintenance: !isAllowed,
      expires: CONFIG.expires,
      server_date: today,
      message: CONFIG.message,
    };

    return new Response(JSON.stringify(payload, null, 2), {
      status: isAllowed ? 200 : 503,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        "Pragma": "no-cache",
        "Expires": "0",
        "Access-Control-Allow-Origin": "*",
      },
    });
  },
};

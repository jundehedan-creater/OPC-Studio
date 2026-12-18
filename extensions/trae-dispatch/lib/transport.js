"use strict";

const http = require("node:http");

class SafeTransportError extends Error {
  constructor(code, status = null) { super(code); this.code = code; this.status = status; }
}

function createClient({token, port = 8787, hostname = "127.0.0.1", request = http.request}) {
  if (hostname !== "127.0.0.1" || !Number.isInteger(port) || port < 1 || port > 65535
      || typeof token !== "string" || token.length < 32 || token.length > 1024 || /[\r\n]/.test(token)) {
    throw new SafeTransportError("invalid_local_transport_configuration");
  }
  function headers() { return {Authorization: "Bearer " + token, "Content-Type": "application/json"}; }
  return {
    call(method, target, body = undefined) {
      if (!/^\/v1\/[A-Za-z0-9_/?=&.-]+$/.test(target)) return Promise.reject(new SafeTransportError("invalid_local_path"));
      return new Promise((resolve, reject) => {
        const encoded = body === undefined ? undefined : Buffer.from(JSON.stringify(body));
        const req = request({hostname, port, path: target, method, headers: {
          ...headers(), ...(encoded ? {"Content-Length": encoded.length} : {}),
        }, agent: false}, response => {
          const chunks = [];
          let length = 0;
          response.on("data", chunk => {
            length += chunk.length;
            if (length > 8 * 1024 * 1024) {
              response.destroy(); reject(new SafeTransportError("local_response_too_large"));
            } else chunks.push(chunk);
          });
          response.on("end", () => {
            if (response.statusCode < 200 || response.statusCode >= 300) {
              reject(new SafeTransportError("local_http_error", response.statusCode)); return;
            }
            try { resolve(JSON.parse(Buffer.concat(chunks).toString("utf8"))); }
            catch { reject(new SafeTransportError("invalid_local_json")); }
          });
          response.on("error", () => reject(new SafeTransportError("local_response_error")));
        });
        req.setTimeout(10000, () => req.destroy(new SafeTransportError("local_request_timeout")));
        req.on("error", () => reject(new SafeTransportError("local_request_failed")));
        if (encoded) req.write(encoded);
        req.end();
      });
    },
    events(after, {signal, onEvent, onCursor}) {
      if (!Number.isSafeInteger(after) || after < 0) return Promise.reject(new SafeTransportError("invalid_cursor"));
      return new Promise((resolve, reject) => {
        let settled = false;
        const finish = error => {
          if (settled) return;
          settled = true;
          signal?.removeEventListener("abort", abort);
          error ? reject(error) : resolve();
        };
        const parser = new SseParser(onEvent, onCursor);
        const req = request({hostname, port, path: "/v1/events?after=" + after, method: "GET",
          headers: {...headers(), Accept: "text/event-stream"}, agent: false}, response => {
          if (response.statusCode !== 200 || !String(response.headers["content-type"]).startsWith("text/event-stream")) {
            response.resume(); finish(new SafeTransportError("event_stream_rejected")); return;
          }
          response.setEncoding("utf8");
          response.on("data", text => {
            try { parser.push(text); } catch { req.destroy(); finish(new SafeTransportError("invalid_event_stream")); }
          });
          response.on("end", () => finish());
          response.on("close", () => finish());
          response.on("error", () => finish(new SafeTransportError("event_stream_failed")));
        });
        const abort = () => { req.destroy(); finish(); };
        req.setTimeout(35000, () => req.destroy());
        req.on("error", () => finish(signal?.aborted ? undefined : new SafeTransportError("event_stream_failed")));
        signal?.addEventListener("abort", abort, {once: true});
        if (signal?.aborted) abort();
        req.end();
      });
    },
  };
}

class SseParser {
  constructor(onEvent, onCursor = () => {}) {
    this.onEvent = onEvent;
    this.onCursor = onCursor;
    this.buffer = "";
  }
  push(text) {
    this.buffer += text;
    if (this.buffer.length > 1024 * 1024) throw new Error("event_too_large");
    let end;
    while ((end = this.buffer.indexOf("\n\n")) !== -1) {
      const frame = this.buffer.slice(0, end);
      this.buffer = this.buffer.slice(end + 2);
      let id = null;
      const data = [];
      for (const line of frame.split("\n")) {
        if (line.startsWith("id: ") && /^\d+$/.test(line.slice(4))) id = Number(line.slice(4));
        if (line.startsWith("data: ")) data.push(line.slice(6));
      }
      if (data.length) this.onEvent(JSON.parse(data.join("\n")));
      if (Number.isSafeInteger(id)) this.onCursor(id);
    }
  }
}

module.exports = {SafeTransportError, createClient, SseParser};

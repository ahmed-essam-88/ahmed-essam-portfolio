import base64, json, os, socket, struct, time, urllib.request


class WS:
    def __init__(self, url, timeout=30):
        rest = url[5:]
        hostport, path = rest.split('/', 1)
        host, port = hostport.split(':')
        self.s = socket.create_connection((host, int(port)), timeout=timeout)
        key = base64.b64encode(os.urandom(16)).decode()
        req = ("GET /%s HTTP/1.1\r\nHost: %s\r\nUpgrade: websocket\r\nConnection: Upgrade\r\n"
               "Sec-WebSocket-Key: %s\r\nSec-WebSocket-Version: 13\r\n\r\n" % (path, hostport, key))
        self.s.sendall(req.encode())
        buf = b''
        while b'\r\n\r\n' not in buf:
            d = self.s.recv(4096)
            if not d:
                raise EOFError('handshake')
            buf += d
        self.buf = buf.split(b'\r\n\r\n', 1)[1]

    def _read(self, n):
        while len(self.buf) < n:
            d = self.s.recv(1 << 16)
            if not d:
                raise EOFError('closed')
            self.buf += d
        out, self.buf = self.buf[:n], self.buf[n:]
        return out

    def _frame(self, op, data):
        hdr = bytearray([0x80 | op])
        n = len(data)
        mask = os.urandom(4)
        if n < 126:
            hdr.append(0x80 | n)
        elif n < 65536:
            hdr.append(0x80 | 126)
            hdr += struct.pack('>H', n)
        else:
            hdr.append(0x80 | 127)
            hdr += struct.pack('>Q', n)
        hdr += mask
        self.s.sendall(bytes(hdr) + bytes(b ^ mask[i % 4] for i, b in enumerate(data)))

    def send(self, obj):
        self._frame(0x1, json.dumps(obj).encode())

    def recv(self):
        while True:
            b1, b2 = self._read(2)
            op = b1 & 0x0f
            ln = b2 & 0x7f
            if ln == 126:
                ln = struct.unpack('>H', self._read(2))[0]
            elif ln == 127:
                ln = struct.unpack('>Q', self._read(8))[0]
            payload = self._read(ln) if ln else b''
            if op == 0x9:
                self._frame(0xA, payload)
                continue
            if op == 0x8:
                raise EOFError('close')
            if op in (0x1, 0x2):
                return json.loads(payload.decode())


class CDP:
    def __init__(self, port=9333):
        for _ in range(60):
            try:
                data = json.load(urllib.request.urlopen('http://127.0.0.1:%d/json/list' % port, timeout=2))
                pages = [t for t in data if t.get('type') == 'page']
                if pages:
                    break
            except Exception:
                pass
            time.sleep(0.2)
        else:
            raise RuntimeError('no devtools target')
        self.ws = WS(pages[0]['webSocketDebuggerUrl'])
        self.id = 0

    def call(self, method, params=None, timeout=40):
        self.id += 1
        mid = self.id
        self.ws.send({'id': mid, 'method': method, 'params': params or {}})
        end = time.time() + timeout
        while time.time() < end:
            msg = self.ws.recv()
            if msg.get('id') == mid:
                if 'error' in msg:
                    raise RuntimeError('%s -> %s' % (method, msg['error']))
                return msg.get('result', {})
        raise RuntimeError('timeout on %s' % method)

    def js(self, expr):
        r = self.call('Runtime.evaluate', {'expression': expr, 'returnByValue': True, 'awaitPromise': True})
        return r.get('result', {}).get('value')

    def goto(self, url):
        self.call('Page.navigate', {'url': url})

    def size(self, w, h, dpr=1, mobile=False):
        self.call('Emulation.setDeviceMetricsOverride', {'width': w, 'height': h, 'deviceScaleFactor': dpr, 'mobile': mobile})

    def shot(self, path, clip=None, fmt='jpeg', quality=85):
        p = {'format': fmt, 'quality': quality, 'captureBeyondViewport': False}
        if clip:
            p['clip'] = dict(clip, scale=clip.get('scale', 1))
        r = self.call('Page.captureScreenshot', p)
        open(path, 'wb').write(base64.b64decode(r['data']))
        return path

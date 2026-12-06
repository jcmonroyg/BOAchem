
import os
import http.server, threading, webbrowser, socket
from functools import partial

carpeta = os.path.dirname(os.path.abspath(__file__))


class SinCache(http.server.SimpleHTTPRequestHandler):
    """Sirve los archivos sin dejar que el navegador guarde copias viejas."""
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()


handler = partial(SinCache, directory=carpeta)

# Si el puerto 8000 ya está ocupado (otro servidor abierto), prueba el siguiente
servidor = None
for puerto in range(8000, 8011):
    try:
        servidor = http.server.ThreadingHTTPServer(("0.0.0.0", puerto), handler)  # 0.0.0.0 = también desde el wifi
        break
    except OSError:
        print(f"El puerto {puerto} ya está en uso, probando otro...")

if servidor is None:
    raise SystemExit("No se encontró un puerto libre entre 8000 y 8010.")

def ip_wifi():
    """Dirección de este computador en la red wifi (para abrir desde el celular)."""
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(("10.255.255.255", 1))   # no envía nada, solo elige la tarjeta de red
        return s.getsockname()[0]
    except OSError:
        return None
    finally:
        s.close()

url = f"http://localhost:{puerto}/index.html"
ip = ip_wifi()
print(f"Sirviendo la carpeta: {carpeta}")
print(f"En este computador:  {url}")
if ip:
    print(f"En el celular (mismo wifi):  http://{ip}:{puerto}/index.html")
print("Deja esta ventana abierta. Para detener el servidor presiona Ctrl+C.")

threading.Timer(0.5, lambda: webbrowser.open(url)).start()

try:
    servidor.serve_forever()          # mantiene el servidor vivo
except KeyboardInterrupt:
    print("\nServidor detenido.")
    servidor.server_close()

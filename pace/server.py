# Serves the versions of the game to the simulator and writes down what it measures.
import http.server,sys,os
os.chdir(sys.argv[1])
class H(http.server.SimpleHTTPRequestHandler):
    extensions_map={**http.server.SimpleHTTPRequestHandler.extensions_map,'.mjs':'text/javascript','.woff2':'font/woff2'}
    def do_POST(self):
        t=self.rfile.read(int(self.headers['Content-Length'])).decode()
        open('result.txt','a').write(t+'\n');self.send_response(204);self.end_headers()
    def end_headers(self):
        self.send_header('Cache-Control','no-store');super().end_headers()
    def log_message(self,*a):pass
http.server.ThreadingHTTPServer(('127.0.0.1',8000),H).serve_forever()

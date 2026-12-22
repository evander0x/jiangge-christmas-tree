import http.server,webbrowser,os,pathlib
os.chdir(pathlib.Path(__file__).resolve().parent/'app')
class Web(http.server.SimpleHTTPRequestHandler):
    extensions_map={**http.server.SimpleHTTPRequestHandler.extensions_map,'.wasm':'application/wasm','.mjs':'text/javascript','.js':'text/javascript','.task':'application/octet-stream'}
with http.server.ThreadingHTTPServer(('127.0.0.1',0),Web) as server:
    url='http://127.0.0.1:%d/'%server.server_port
    print('jiangge-christmas-tree',url,flush=True)
    webbrowser.open(url)
    try:server.serve_forever()
    except KeyboardInterrupt:pass

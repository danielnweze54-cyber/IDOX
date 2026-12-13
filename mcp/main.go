package main

import (
	"bufio"
	"encoding/json"
	"flag"
	"os"
)

type rpcReq struct {
	JSONRPC string          `json:"jsonrpc"`
	ID      any             `json:"id"`
	Method  string          `json:"method"`
	Params  json.RawMessage `json:"params"`
}

func main() {
	rpcURL := flag.String("rpc", "https://rpc.onyx.testnets.gno.land:443", "Gno RPC URL")
	pkgPath := flag.String("pkg", "gno.land/r/g1stjpk272rj9nfsca8q7yzeesp7nfv0ysz08mne/idox", "Idox realm path")
	flag.Parse()

	reader := NewGnoReader(*rpcURL, *pkgPath)
	sc := bufio.NewScanner(os.Stdin)
	enc := json.NewEncoder(os.Stdout)

	for sc.Scan() {
		var req rpcReq
		if json.Unmarshal(sc.Bytes(), &req) != nil || req.ID == nil {
			continue
		}
		var result any
		switch req.Method {
		case "initialize":
			result = map[string]any{"protocolVersion": "2024-11-05", "capabilities": map[string]any{"tools": map[string]any{}}, "serverInfo": map[string]string{"name": "idox-mcp", "version": "0.1.0"}}
		case "tools/list":
			result = map[string]any{"tools": toolDefs()}
		case "tools/call":
			var p struct {
				Name      string            `json:"name"`
				Arguments map[string]string `json:"arguments"`
			}
			_ = json.Unmarshal(req.Params, &p)
			out, err := dispatchTool(reader, p.Name, p.Arguments)
			if err != nil {
				out = "error: " + err.Error()
			}
			result = map[string]any{"content": []map[string]string{{"type": "text", "text": out}}}
		}
		_ = enc.Encode(map[string]any{"jsonrpc": "2.0", "id": req.ID, "result": result})
	}
}

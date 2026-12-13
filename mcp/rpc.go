package main

import (
	"bytes"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"net/http"
	"time"
)

type GnoReader struct {
	RPC     string
	PkgPath string
	Client  *http.Client
}

func (g *GnoReader) QueryRender(route string) (string, error) {
	q := base64.StdEncoding.EncodeToString([]byte(g.PkgPath + ":" + route))
	body, _ := json.Marshal(map[string]any{
		"jsonrpc": "2.0", "id": 1, "method": "abci_query",
		"params": map[string]string{"path": "vm/qrender", "data": q},
	})
	resp, err := g.Client.Post(g.RPC, "application/json", bytes.NewReader(body))
	if err != nil {
		return "", err
	}
	defer resp.Body.Close()
	var out struct {
		Result struct {
			Response struct {
				ResponseBase struct {
					Data string `json:"Data"`
					Log  string `json:"Log"`
				} `json:"ResponseBase"`
			} `json:"response"`
		} `json:"result"`
	}
	if err := json.NewDecoder(resp.Body).Decode(&out); err != nil {
		return "", err
	}
	raw, err := base64.StdEncoding.DecodeString(out.Result.Response.ResponseBase.Data)
	if err != nil || len(raw) == 0 {
		return "", fmt.Errorf("empty query result: %s", out.Result.Response.ResponseBase.Log)
	}
	return string(raw), nil
}

func NewGnoReader(rpc, pkg string) *GnoReader {
	return &GnoReader{RPC: rpc, PkgPath: pkg, Client: &http.Client{Timeout: 10 * time.Second}}
}

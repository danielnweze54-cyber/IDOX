package main

import (
	"encoding/json"
	"fmt"
)

func toolDefs() []map[string]any {
	return []map[string]any{
		{"name": "idox_get_policy", "description": "Read deterministic on-chain GuardrailPolicy JSON", "inputSchema": map[string]any{"type": "object", "properties": map[string]any{}}},
		{"name": "idox_list_vaults", "description": "List all Idox escrow vaults as JSON", "inputSchema": map[string]any{"type": "object", "properties": map[string]any{}}},
		{"name": "idox_get_vault", "description": "Get full vault & milestone details by ID", "inputSchema": map[string]any{"type": "object", "required": []string{"vault_id"}, "properties": map[string]any{"vault_id": map[string]string{"type": "string"}}}},
		{"name": "idox_get_builder", "description": "Get builder profile and verified badges by g1 address", "inputSchema": map[string]any{"type": "object", "required": []string{"address"}, "properties": map[string]any{"address": map[string]string{"type": "string"}}}},
		{"name": "idox_build_submit_tx", "description": "Build unsigned SubmitProof MsgCall JSON (no private keys)", "inputSchema": map[string]any{"type": "object", "required": []string{"vault_id", "milestone_id", "proof_hash"}, "properties": map[string]any{"vault_id": map[string]string{"type": "string"}, "milestone_id": map[string]string{"type": "string"}, "proof_hash": map[string]string{"type": "string"}}}},
	}
}

func dispatchTool(r *GnoReader, name string, args map[string]string) (string, error) {
	switch name {
	case "idox_get_policy":
		return r.QueryRender("json/policy")
	case "idox_list_vaults":
		return r.QueryRender("json/vaults")
	case "idox_get_vault":
		return r.QueryRender("json/vault/" + args["vault_id"])
	case "idox_get_builder":
		return r.QueryRender("json/builder/" + args["address"])
	case "idox_build_submit_tx":
		b, _ := json.MarshalIndent(map[string]any{
			"type": "/vm.m_call", "pkg_path": r.PkgPath, "func": "SubmitProof",
			"args": []string{args["vault_id"], args["milestone_id"], args["proof_hash"]},
		}, "", "  ")
		return string(b), nil
	default:
		return "", fmt.Errorf("unknown tool: %s", name)
	}
}

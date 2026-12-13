package main

import (
	"testing"
	"time"
)

func TestSanitizeAuditNoteAndIdempotency(t *testing.T) {
	got := SanitizeAuditNote("OK\nwith\tpipes|and\rctrl", 16)
	if got != "OK with pipes an" {
		t.Fatalf("unexpected sanitized note: %q", got)
	}
	g := NewIdempotencyGuard(5*time.Second, 20*time.Second)
	t0 := time.Now()
	if !g.Allow(1, 0, "ipfs://abc", t0) {
		t.Fatal("expected first attempt allowed")
	}
	if w := g.MarkFailure(1, 0, "ipfs://abc", t0); w != 5*time.Second {
		t.Fatalf("expected 5s backoff, got %v", w)
	}
	if g.Allow(1, 0, "ipfs://abc", t0.Add(2*time.Second)) {
		t.Fatal("expected blocked during backoff")
	}
	g.MarkSuccess(1, 0, "ipfs://abc")
	if g.Allow(1, 0, "ipfs://abc", t0.Add(time.Hour)) {
		t.Fatal("expected permanently blocked after success")
	}
}

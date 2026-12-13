package main

import (
	"fmt"
	"strings"
	"sync"
	"time"
)

func SanitizeAuditNote(note string, maxLen int) string {
	var b strings.Builder
	for _, r := range note {
		if r < 32 || r == 127 || r == '|' {
			b.WriteByte(' ')
		} else {
			b.WriteRune(r)
		}
	}
	clean := strings.Join(strings.Fields(b.String()), " ")
	if maxLen > 0 && len(clean) > maxLen {
		return clean[:maxLen]
	}
	return clean
}

type attemptState struct {
	failures  int
	nextRetry time.Time
	done      bool
}

type IdempotencyGuard struct {
	mu      sync.Mutex
	base    time.Duration
	maxWait time.Duration
	entries map[string]*attemptState
}

func NewIdempotencyGuard(base, maxWait time.Duration) *IdempotencyGuard {
	return &IdempotencyGuard{base: base, maxWait: maxWait, entries: make(map[string]*attemptState)}
}

func itemKey(vaultID uint64, milestoneID int, proofHash string) string {
	return fmt.Sprintf("%d:%d:%s", vaultID, milestoneID, proofHash)
}

func (g *IdempotencyGuard) Allow(vaultID uint64, milestoneID int, proofHash string, now time.Time) bool {
	g.mu.Lock()
	defer g.mu.Unlock()
	st, ok := g.entries[itemKey(vaultID, milestoneID, proofHash)]
	if !ok {
		return true
	}
	return !st.done && !now.Before(st.nextRetry)
}

func (g *IdempotencyGuard) MarkSuccess(vaultID uint64, milestoneID int, proofHash string) {
	g.mu.Lock()
	defer g.mu.Unlock()
	g.entries[itemKey(vaultID, milestoneID, proofHash)] = &attemptState{done: true}
}

func (g *IdempotencyGuard) MarkFailure(vaultID uint64, milestoneID int, proofHash string, now time.Time) time.Duration {
	g.mu.Lock()
	defer g.mu.Unlock()
	k := itemKey(vaultID, milestoneID, proofHash)
	st, ok := g.entries[k]
	if !ok {
		st = &attemptState{}
		g.entries[k] = st
	}
	st.failures++
	wait := g.base << (st.failures - 1)
	if wait > g.maxWait {
		wait = g.maxWait
	}
	st.nextRetry = now.Add(wait)
	return wait
}

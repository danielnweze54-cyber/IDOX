"use client";

import { useEffect, useState } from "react";

interface RoomPost {
  sender: string;
  body_or_cid: string;
  block_height: number;
}

interface RoomData {
  id: string;
  mode: number;
  gate_rule: string;
  context_ref: string;
  archived: boolean;
  total_posts: number;
  posts: RoomPost[];
}

const AI_AGENT =
  "g19vhjvvuzkf483arqmhyqty2zalz7m4cxzw03ep";

export default function RoomsView() {
  const [room, setRoom] = useState<RoomData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  async function fetchRoom(manual = false) {
    if (manual) setRefreshing(true);

    try {
      const response = await fetch("/api/gno/rooms", {
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to load room.");
      }

      setRoom(data);
      setError("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect to Onyx."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    fetchRoom();

    const interval = setInterval(() => {
      fetchRoom();
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <h2>IDOX Rooms</h2>
          <p>Live messaging on the Gno Onyx testnet.</p>
        </div>

        <span className="live-label">
          <span className="status-dot" />
          ONYX TESTNET
        </span>
      </div>

      {loading ? (
        <div className="empty-state">
          <strong>Loading board-1...</strong>
          <p>Fetching live room data from Onyx.</p>
        </div>
      ) : error && !room ? (
        <div className="empty-state">
          <strong>Unable to load room</strong>
          <p>{error}</p>
          <button
            className="room-refresh-button"
            onClick={() => fetchRoom(true)}
            disabled={refreshing}
          >
            {refreshing ? "Retrying..." : "Retry"}
          </button>
        </div>
      ) : room ? (
        <>
          {error && (
            <p className="room-error">
              Refresh failed: {error}
            </p>
          )}

          <div className="stats-grid">
            <article className="stat-card">
              <div className="stat-top">
                <span>Room</span>
              </div>
              <strong>{room.id}</strong>
              <small>Public board</small>
            </article>

            <article className="stat-card">
              <div className="stat-top">
                <span>Total posts</span>
              </div>
              <strong>{room.total_posts}</strong>
              <small>On-chain messages</small>
            </article>

            <article className="stat-card">
              <div className="stat-top">
                <span>Access rule</span>
              </div>
              <strong>{room.gate_rule}</strong>
              <small>Credential required</small>
            </article>
          </div>

          <div className="panel-heading room-activity-heading">
            <div>
              <h2>Room activity</h2>
              <p>Messages retrieved directly from Onyx.</p>
            </div>

            <button
              className="room-refresh-button"
              onClick={() => fetchRoom(true)}
              disabled={refreshing}
            >
              {refreshing ? "Refreshing..." : "↻ Refresh"}
            </button>
          </div>

          <div className="room-posts">
            {room.posts.map((post, index) => {
              const isAgent = post.sender === AI_AGENT;

              return (
                <article
                  className="panel"
                  key={`${post.sender}-${post.block_height}-${index}`}
                >
                  <div className="panel-heading">
                    <div>
                      <strong>
                        {isAgent ? "IDOX AI Agent" : "Room participant"}
                      </strong>
                      <p>
                        {post.sender.slice(0, 12)}...
                        {post.sender.slice(-6)}
                      </p>
                    </div>

                    {isAgent && (
                      <span className="live-label">AI AGENT</span>
                    )}
                  </div>

                  <p>{post.body_or_cid}</p>

                  <small>
                    Block height: {post.block_height}
                  </small>
                </article>
              );
            })}
          </div>
        </>
      ) : (
        <div className="empty-state">
          <strong>No room data available</strong>
        </div>
      )}
    </section>
  );
}

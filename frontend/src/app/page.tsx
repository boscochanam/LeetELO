"use client";

import { useState, useEffect } from "react";
import { RankHeader } from "@/components/dashboard/RankHeader";
import { KillFeed } from "@/components/dashboard/KillFeed";
import { DecayWarning } from "@/components/dashboard/DecayWarning";
import { RefreshCcw, Code2, Github as GithubIcon } from "lucide-react";
import { RankUpAnimation } from "@/components/dashboard/RankUpAnimation";
import { fetchUserStats, syncActivity, fetchActivityFeed } from "@/lib/api";
import { RankRoadmap } from "@/components/dashboard/RankRoadmap";
import { StatsPanel } from "@/components/dashboard/StatsPanel";
import { HeatmapGrid } from "@/components/dashboard/HeatmapGrid";

const TARGET_USERNAME = process.env.NEXT_PUBLIC_LEETCODE_USERNAME || "QuantDev";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState(TARGET_USERNAME);
  const [currentUser, setCurrentUser] = useState(TARGET_USERNAME);
  const [user, setUser] = useState<any>({
    username: TARGET_USERNAME,
    current_rank: "Iron 1",
    total_xp: 0,
    lc_rating: 0,
    rank_at_risk: false,
    global_rank: null
  });
  const [activities, setActivities] = useState<any[]>([]);
  const [isSyncing, setIsSyncing] = useState(false);
  const [showRankUp, setShowRankUp] = useState(false);
  const [notification, setNotification] = useState<{ message: string, type: 'success' | 'error' } | null>(null);
  const [heatmapData, setHeatmapData] = useState<{ leetcode: any, github: any }>({ leetcode: {}, github: [] });

  const [isLoading, setIsLoading] = useState(false);

  const loadData = async (username: string) => {
    setIsLoading(true);
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";
      await fetch(`${apiBase}/users?username=${username}`, {
        method: "POST"
      });

      let stats = await fetchUserStats(username);

      // Auto-sync if user has 0 XP (likely first-time search)
      if (stats && stats.total_xp === 0) {
        const result = await syncActivity(username);
        if (result) {
          stats = await fetchUserStats(username);
        }
      }

      if (stats) setUser(stats);

      const feed = await fetchActivityFeed(username);
      setActivities(feed || []);

      // Fetch heatmap data
      const hmResponse = await fetch(`${apiBase}/users/${username}/heatmap`);
      if (hmResponse.ok) {
        const hmData = await hmResponse.json();
        setHeatmapData(hmData);
      }
    } catch (error) {
      console.error("Failed to load data", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData(currentUser);
  }, [currentUser]);

  const handleSync = async () => {
    setIsSyncing(true);
    setNotification(null);
    try {
      const result = await syncActivity(currentUser);
      setIsSyncing(false);

      if (result) {
        setNotification({ message: `+${result.xp_gained} XP`, type: 'success' });

        if (result.new_rank !== user.current_rank && user.total_xp > 0) {
          setShowRankUp(true);
        }

        loadData(currentUser);
      } else {
        throw new Error("Sync failed");
      }
    } catch (error) {
      setIsSyncing(false);
      setNotification({ message: "Sync failed", type: 'error' });
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setCurrentUser(searchQuery.trim());
    }
  };

  // Auto-dismiss notification
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  return (
    <main className="min-h-screen p-6 md:p-10 max-w-7xl mx-auto relative">
      <DecayWarning isAtRisk={user.rank_at_risk} />

      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 z-[150] bg-background/80 backdrop-blur-sm flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
            <p className="text-xs font-black uppercase tracking-[0.3em] text-white animate-pulse">
              Initializing Agent...
            </p>
          </div>
        </div>
      )}

      {showRankUp && (
        <RankUpAnimation
          newRank={user.current_rank}
          onComplete={() => setShowRankUp(false)}
        />
      )}

      {/* Minimal Notification Toast */}
      {notification && (
        <div className={`fixed top-6 right-6 z-[100] px-4 py-2 text-sm font-semibold transition-all ${notification.type === 'success'
          ? 'bg-secondary text-secondary-foreground'
          : 'bg-primary text-primary-foreground'
          }`}>
          {notification.message}
        </div>
      )}

      {/* Top Bar */}
      <header className="flex items-center justify-between mb-10 gap-4">
        <div className="flex items-center gap-6">
          <h1 className="text-sm font-bold uppercase tracking-[0.3em] text-muted-foreground shrink-0">
            LeetElo
          </h1>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="relative group max-w-xs">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="SEARCH AGENT..."
              className="bg-card/50 border border-border px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest focus:outline-none focus:border-primary transition-colors w-40 focus:w-60"
            />
            <button type="submit" className="hidden" />
          </form>
        </div>

        <div className="flex items-center gap-6">
          <div className="text-right hidden sm:block">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#ece8e1]">
              {user.username}
            </p>
            <p className="text-[8px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Agent Status: Active
            </p>
          </div>

          <button
            onClick={handleSync}
            disabled={isSyncing}
            className="flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground hover:bg-card transition-colors disabled:opacity-50 border border-transparent hover:border-border"
          >
            <RefreshCcw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
            Sync
          </button>
        </div>
      </header>

      {/* Hero: Rank Display */}
      <section className="mb-12">
        <RankHeader
          rank={user.current_rank}
          rating={user.lc_rating || 0}
          totalXP={user.total_xp}
          globalRank={user.global_rank}
        />
      </section>

      {/* Rank Roadmap Strip */}
      <section className="mb-12">
        <RankRoadmap currentRank={user.current_rank} />
      </section>

      {/* Agent Discipline: Heatmaps */}
      <section className="mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <HeatmapGrid
            title="LeetCode Protocol"
            data={heatmapData.leetcode}
            icon={Code2}
          />
          <HeatmapGrid
            title="GitHub Contributions"
            data={heatmapData.github}
            icon={GithubIcon}
            colorScale={[
              "bg-card/30",
              "bg-secondary/20",
              "bg-secondary/40",
              "bg-secondary/70",
              "bg-secondary"
            ]}
          />
        </div>
      </section>

      {/* Two Column: Stats + Activity */}
      <section className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2">
          <StatsPanel totalXP={user.total_xp} githubUrl={user.github_url} />
        </div>
        <div className="lg:col-span-3">
          <KillFeed activities={activities} />
        </div>
      </section>
    </main>
  );
}

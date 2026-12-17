function estimateHandicap(rounds) {
    const recent = rounds.filter(round => !round.inactiveSeason).slice(0, 20);
    if (recent.length < 20 || recent.some(round => !Number.isFinite(round.differential))) return null;
    const best = recent.map(round => round.differential).sort((a, b) => a - b).slice(0, 8);
    return Math.min(54, Math.round(best.reduce((sum, value) => sum + value, 0) / 8 * 10) / 10);
}

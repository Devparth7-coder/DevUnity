import { CertificateModel, EventModel, LeaderboardModel, ProjectModel, UserModel } from "@devunity/database";

export class PlatformService {
  async overview() {
    const [members, activeProjects, eventsHosted, certificatesIssued, featuredProjects, upcomingEvents, leaderboard] =
      await Promise.all([
        UserModel.countDocuments({ disabledAt: { $exists: false } }),
        ProjectModel.countDocuments({ status: "approved" }),
        EventModel.countDocuments({ status: "completed" }),
        CertificateModel.countDocuments({ revokedAt: { $exists: false } }),
        ProjectModel.find({ status: "approved", visibility: "public" })
          .sort({ likes: -1, createdAt: -1 })
          .limit(4)
          .lean(),
        EventModel.find({ status: "published", startsAt: { $gte: new Date() } })
          .sort({ startsAt: 1 })
          .limit(4)
          .lean(),
        LeaderboardModel.findOne({ period: "overall", periodKey: "overall" }).lean(),
      ]);

    return {
      stats: {
        members,
        activeProjects,
        eventsHosted,
        certificatesIssued,
      },
      leadership: [
        { role: "President", name: "Dev Parth" },
        { role: "Vice President", name: "Hariom Yadav" },
        { role: "Tech Head", name: "Devansh Kumar Yadav" },
        { role: "Design Lead", name: "Avanish Kumar" },
      ],
      featuredProjects,
      upcomingEvents,
      leaderboard: leaderboard?.entries.slice(0, 5) ?? [],
    };
  }
}

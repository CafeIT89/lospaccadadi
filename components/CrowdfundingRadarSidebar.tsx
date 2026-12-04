import { getGamefoundProjects } from "@/lib/gamefound";
import { getCachedKickstarterProjects } from "@/lib/kickstarter-service";

type Platform = "Gamefound" | "Kickstarter";

type SidebarCampaign = {
  title: string;
  image: string;
  url: string;
  raised: number;
  backers: number;
  currency: string;
};

type CrowdfundingRadarSidebarProps = {
  platform: Platform;
};

export default async function CrowdfundingRadarSidebar({
  platform,
}: CrowdfundingRadarSidebarProps) {
  let campaigns: SidebarCampaign[] = [];

  try {
    const projects =
      platform === "Gamefound"
        ? await getGamefoundProjects()
        : await getCachedKickstarterProjects();

    campaigns = projects.slice(0, 4);
  } catch (error) {
    console.error(
      `[Crowdfunding Radar Sidebar] Errore ${platform}:`,
      error
    );
  }

  return (
    <section className="min-w-0 rounded-2xl border border-brand-border bg-surface p-4">
      <header className="mb-5">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary">
          Crowdfunding Radar
        </p>

        <h2 className="mt-2 font-heading text-3xl uppercase leading-tight text-white">
          {platform === "Kickstarter"
            ? "Kicktraq"
            : "Gamefound"}
        </h2>

        <p className="mt-2 text-sm leading-5 text-muted">
          Campagne da tenere d&apos;occhio
        </p>
      </header>

      {campaigns.length === 0 ? (
        <p className="text-sm text-muted">
          Nessuna campagna disponibile.
        </p>
      ) : (
        <div className="space-y-4">
          {campaigns.map((campaign) => (
            <article
              key={campaign.url}
              className="group min-w-0 overflow-hidden rounded-xl border border-brand-border bg-background transition hover:border-primary"
            >
              <a
                href={campaign.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden bg-black"
              >
                {campaign.image ? (
                  <img
                    src={campaign.image}
                    alt={campaign.title}
                    width={640}
                    height={360}
                    loading="lazy"
                    className={`aspect-video w-full object-cover transition duration-300 group-hover:scale-105 ${
                      platform === "Kickstarter"
                        ? "brightness-110 contrast-105"
                        : ""
                    }`}
                  />
                ) : (
                  <div className="flex aspect-video items-center justify-center bg-surface px-3 text-center text-xs text-muted">
                    Immagine non disponibile
                  </div>
                )}
              </a>

              <div className="min-w-0 p-3">
                <h3 className="font-heading text-xl uppercase leading-tight text-white">
                  {campaign.title}
                </h3>

                <div className="mt-3 space-y-1 text-xs leading-5 text-muted">
                  {campaign.raised > 0 && (
                    <p className="break-words">
                      <strong className="text-white">
                        Raccolti:
                      </strong>{" "}
                      {campaign.raised.toLocaleString("it-IT")}{" "}
                      {campaign.currency}
                    </p>
                  )}

                  {campaign.backers > 0 && (
                    <p>
                      <strong className="text-white">
                        Sostenitori:
                      </strong>{" "}
                      {campaign.backers.toLocaleString("it-IT")}
                    </p>
                  )}
                </div>

                <a
                  href={campaign.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex text-xs font-semibold text-primary transition hover:text-primary-hover"
                >
                  Vai alla campagna &rarr;
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
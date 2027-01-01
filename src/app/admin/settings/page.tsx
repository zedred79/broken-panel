import { prisma } from "@/lib/prisma";
import { SiteSettingsForm } from "@/components/admin/SiteSettingsForm";
import { ChangePasswordForm } from "@/components/admin/ChangePasswordForm";
import { DEFAULT_HEADER_LOGO, DEFAULT_HERO_LOGO } from "@/lib/site-settings";
import { requireAdminPage } from "@/lib/require-admin";

export const dynamic = "force-dynamic";

export default async function SiteSettingsPage() {
  await requireAdminPage();
  const settings = await prisma.siteSetting.findUnique({
    where: { id: "singleton" },
  });

  return (
    <div>
      <h1 className="font-display mb-2 text-3xl tracking-wide">
        Site settings
      </h1>
      <p className="mb-8 text-sm text-muted">
        Customize the logos shown on the public site.
      </p>

      <SiteSettingsForm
        initial={{
          headerLogo: settings?.headerLogo ?? null,
          heroLogo: settings?.heroLogo ?? null,
          defaultHeaderLogo: DEFAULT_HEADER_LOGO,
          defaultHeroLogo: DEFAULT_HERO_LOGO,
        }}
      />

      <div className="mt-10">
        <ChangePasswordForm />
      </div>
    </div>
  );
}

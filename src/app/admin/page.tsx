import { AdminRoomCms } from "@/components/admin-room-cms";
import { getAdminPageMetadata } from "@/lib/admin-page-metadata";
import { defaultLocale } from "@/lib/i18n";

export const metadata = getAdminPageMetadata(defaultLocale);

export default function AdminPage() {
  return <AdminRoomCms locale={defaultLocale} />;
}

import { notFound } from "next/navigation";
import { AuthProvider } from "@/contexts/AuthContext";
import { ShopProvider } from "@/contexts/ShopContext";
import { ToastProvider } from "@/contexts/ToastContext";
import { isLocale, type Locale } from "@/lib/i18n/config";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  return (
    <AuthProvider>
      <ToastProvider>
        <ShopProvider>
          <div lang={locale} className="flex min-h-full flex-1 flex-col">
            {children}
          </div>
        </ShopProvider>
      </ToastProvider>
    </AuthProvider>
  );
}

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getServiceImages } from "@/lib/service-visuals";
import type { Service } from "@/types";
import { cn } from "@/lib/utils";

const IMG_ZOOM =
  "object-cover transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-110";

interface ServiceCardProps {
  service: Pick<Service, "service_id" | "slug" | "title" | "short_description" | "category" | "banner_image" | "gallery">;
  index: number;
  featured?: boolean;
  className?: string;
}

export default function ServiceCard({ service, index, featured = false, className }: ServiceCardProps) {
  const visual = getServiceImages(service, index);
  const Icon = visual.icon;

  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] transition duration-300 hover:-translate-y-1.5",
        featured
          ? "bg-stone-950 text-white shadow-xl shadow-stone-900/20 lg:flex-row"
          : "border border-stone-200/90 bg-white hover:border-primary/35 hover:shadow-xl hover:shadow-stone-900/10",
        className,
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden bg-stone-100",
          featured ? "aspect-4/3 lg:aspect-auto lg:w-[46%] lg:min-h-[18rem]" : "aspect-4/3",
        )}
      >
        <Image
          src={visual.primary}
          alt={service.title}
          fill
          sizes={
            featured
              ? "(max-width: 1024px) 100vw, 45vw"
              : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          }
          className={`${IMG_ZOOM} ${visual.hover ? "group-hover:opacity-0" : ""}`}
        />
        {visual.hover && (
          <Image
            src={visual.hover}
            alt=""
            fill
            sizes={
              featured
                ? "(max-width: 1024px) 100vw, 45vw"
                : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            }
            className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        )}
        <div
          className={cn(
            "absolute inset-0",
            featured
              ? "bg-linear-to-t from-stone-950/40 via-transparent to-transparent lg:bg-linear-to-r lg:from-transparent lg:to-stone-950/40"
              : "bg-linear-to-t from-stone-950/55 via-stone-950/0 to-transparent",
          )}
        />
        <span
          className={cn(
            "absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-2xl transition duration-300",
            featured
              ? "bg-primary text-stone-900 group-hover:scale-105"
              : "bg-white/90 text-stone-800 shadow-md backdrop-blur group-hover:bg-primary",
          )}
        >
          <Icon className="h-5 w-5" />
        </span>
        <span
          className={cn(
            "absolute right-4 top-4 text-sm font-semibold tracking-[0.2em]",
            featured ? "text-white/50" : "text-white/70",
          )}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className={cn("flex flex-1 flex-col p-6", featured && "justify-center lg:p-8")}>
        {service.category && (
          <p
            className={cn(
              "mb-2 text-xs font-semibold uppercase tracking-[0.16em]",
              featured ? "text-primary" : "text-blue",
            )}
          >
            {service.category}
          </p>
        )}
        <h3
          className={cn(
            "text-xl font-semibold transition-colors",
            featured ? "text-white" : "text-stone-900 group-hover:text-blue",
          )}
        >
          {service.title}
        </h3>
        <p
          className={cn(
            "mt-3 flex-1 text-sm leading-relaxed",
            featured ? "text-stone-300" : "text-stone-600",
          )}
        >
          {service.short_description}
        </p>
        <span
          className={cn(
            "mt-5 inline-flex items-center gap-1 text-sm font-semibold",
            featured ? "text-primary" : "text-blue",
          )}
        >
          {featured ? "Explore this service" : "Learn more"}
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

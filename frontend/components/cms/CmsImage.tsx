"use client";

import Image, { type ImageProps } from "next/image";
import { resolveCmsAssetUrl } from "@/lib/cms/api";
import { cn } from "@/lib/utils";

type CmsImageProps = Omit<ImageProps, "src"> & {
  src: string;
};

/**
 * Image loader for CMS / upload URLs. Resolves `/uploads/...` against the API
 * origin and always uses unoptimized rendering so remote production assets work
 * with the static export.
 */
export function CmsImage({ src, alt, className, ...props }: CmsImageProps) {
  const resolved = resolveCmsAssetUrl(src) ?? src;
  const remote = /^https?:\/\//i.test(resolved);

  if (remote && props.fill) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- remote CMS/S3 URLs on static export
      <img
        src={resolved}
        alt={alt}
        className={cn("absolute inset-0 h-full w-full", className)}
        loading={props.priority ? "eager" : "lazy"}
        decoding="async"
      />
    );
  }

  if (remote && !props.fill) {
    const { width, height, ...rest } = props;
    return (
      // eslint-disable-next-line @next/next/no-img-element -- remote CMS/S3 URLs on static export
      <img
        src={resolved}
        alt={alt}
        width={typeof width === "number" ? width : undefined}
        height={typeof height === "number" ? height : undefined}
        className={className}
        loading={rest.priority ? "eager" : "lazy"}
        decoding="async"
      />
    );
  }

  return (
    <Image
      {...props}
      src={resolved}
      alt={alt}
      className={className}
      unoptimized
    />
  );
}

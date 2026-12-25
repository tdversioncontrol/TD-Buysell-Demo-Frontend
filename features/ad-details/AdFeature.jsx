import { useTranslation } from "@/lang/useTranslation";
import { isPdf } from "@/lib/media";
import CustomLink from "@/components/common/CustomLink";
import CustomImage from "@/components/common/CustomImage";
import { CheckCircleIcon, LightbulbIcon, LinkIcon } from "@phosphor-icons/react";

const AdFeature = ({ filteredFields }) => {
  const { t } = useTranslation();
  return (
    <section className="flex flex-col gap-4">
      <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
        <LightbulbIcon size={24} weight="fill" className="text-primary" />
        {t("highlights")}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {filteredFields?.map((feature, index) => {
          return (
            <div className="flex items-start gap-3 rounded-2xl border border-primary/10 bg-primary/5 p-4" key={index}>
              <span className="size-11 shrink-0 rounded-xl bg-white flex items-center justify-center">
                {/* placeholder keeps names aligned when the admin set no image */}
                {feature?.image ? (
                  <CustomImage
                    src={feature.image}
                    alt={feature?.translated_name || feature?.name}
                    height={24}
                    width={24}
                    className="aspect-square size-6"
                  />
                ) : (
                  <CheckCircleIcon size={24} className="text-primary shrink-0" />
                )}
              </span>
              <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                <p className="text-sm text-muted-foreground text-wrap">
                  {feature?.translated_name || feature?.name}
                </p>
                  {feature.type === "fileinput" ? (
                    isPdf(feature?.value?.[0]) ? (
                      <div className="flex gap-1 items-center">
                        <LinkIcon size={20} weight="bold" />
                        <CustomLink
                          href={feature?.value?.[0]}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {t("viewPdf")}
                        </CustomLink>
                      </div>
                    ) : (
                      <CustomLink
                        href={feature?.value}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <CustomImage
                          src={feature?.value}
                          alt="Preview"
                          width={36}
                          height={36}
                        />
                      </CustomLink>
                    )
                  ) : (
                    <p className="font-bold w-full wrap-anywhere">
                      {Array.isArray(feature?.translated_value)
                        ? feature?.translated_value.join(", ")
                        : feature?.translated_value}
                    </p>
                  )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default AdFeature;

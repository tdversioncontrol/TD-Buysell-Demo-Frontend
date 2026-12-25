import dynamic from "next/dynamic";
import { useTranslation } from "@/lang/useTranslation";
import { MapPinIcon } from "@phosphor-icons/react";

const Map = dynamic(() => import("@/features/location/Map"), {
  ssr: false,
});

const AdLocation = ({ productDetails }) => {
  const { t } = useTranslation();
  const address = productDetails?.translated_item?.address || productDetails?.address;

  const handleShowMapClick = () => {
    const googleMapsUrl = `https://www.google.com/maps?q=${address}&ll=${productDetails?.latitude},${productDetails?.longitude}&z=12&t=m`;
    window.open(googleMapsUrl, "_blank");
  };

  return (
    <div className="rounded-3xl border border-primary/10 bg-white overflow-hidden shadow-lg shadow-primary/5">
      <Map
        latitude={productDetails?.latitude}
        longitude={productDetails?.longitude}
      />
      <div className="flex flex-col gap-4 p-5">
        <div className="flex items-start gap-3">
          <span className="size-10 shrink-0 rounded-full bg-primary/10 text-primary flex items-center justify-center">
            <MapPinIcon size={20} weight="fill" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm text-muted-foreground">{t("postedIn")}</p>
            <p className="font-semibold w-full overflow-hidden text-ellipsis">
              {address}
            </p>
          </div>
        </div>
        <button
          className="h-11 px-4 rounded-full w-full flex items-center gap-2 font-semibold justify-center bg-primary/10 text-primary transition-colors hover:bg-primary hover:text-white"
          onClick={handleShowMapClick}
        >
          {t("showOnMap")}
        </button>
      </div>
    </div>
  );
};

export default AdLocation;

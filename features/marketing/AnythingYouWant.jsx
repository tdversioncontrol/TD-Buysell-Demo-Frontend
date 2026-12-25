"use client";
import { useEffect, useState } from "react";
import Img1 from "@/public/assets/Image1.png";
import Img2 from "@/public/assets/Image2.png";
import Img3 from "@/public/assets/Image3.png";
import Img4 from "@/public/assets/Image4.png";
import Img5 from "@/public/assets/Image5.png";
import Img6 from "@/public/assets/Image6.png";
import { getCityDataClient, getKmRangeClient, saveCity } from "@/lib/location";
import { useSelector } from "react-redux";
import { useIsBrowserSupported } from "@/hooks/useIsBrowserSupported";
import { useTranslation } from "@/lang/useTranslation";
import LocationModal from "@/features/location/LocationModal";
import { toast } from "sonner";
import { getCompanyName } from "@/store/slices/settingSlice";
import CustomLink from "@/components/common/CustomLink";
import { VISITED_LANDING_COOKIE, VISITED_LANDING_COOKIE_MAX_AGE_SECONDS } from "@/lib/constants";
import CustomImage from "@/components/common/CustomImage";
import LandingAdEditSearchAutocomplete from "@/features/location/LandingAdEditSearchAutocomplete";
import { useNavigate } from "@/hooks/useNavigate";
import { ArrowRightIcon, GpsFixIcon, MagnifyingGlassIcon } from "@phosphor-icons/react";

const HERO_COLUMNS = [
  [Img1, Img2],
  [Img4, Img5],
  [Img6, Img3],
];

const AnythingYouWant = () => {
  const companyName = useSelector(getCompanyName);
  const [selectedCity, setSelectedCity] = useState(getCityDataClient);
  const IsBrowserSupported = useIsBrowserSupported();
  const { t } = useTranslation();
  const [IsLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const { navigate } = useNavigate();

  useEffect(() => {
    document.cookie = `${VISITED_LANDING_COOKIE}=1; path=/; max-age=${VISITED_LANDING_COOKIE_MAX_AGE_SECONDS}`;
  }, []);

  const handleSearchLocation = () => {
    const isInvalidLocation =
      getKmRangeClient() > 0
        ? !selectedCity?.lat || !selectedCity?.long
        : !selectedCity?.area &&
        !selectedCity?.city &&
        !selectedCity?.state &&
        !selectedCity?.country;

    if (isInvalidLocation) {
      toast.error(t("pleaseSelectLocation"));
      return;
    }
    saveCity(selectedCity);
    navigate("/");
  };

  return (
    <>
      <section
        id="anythingYouWant"
        className="pt-30 pb-10 sm:pt-36 sm:pb-16 xl:pt-44 xl:pb-20 bg-linear-to-br from-primary/15 via-primary/5 to-transparent"
      >
        <div className="container grid grid-cols-1 lg:grid-cols-2 items-center gap-10 xl:gap-16">
          {/* z-10 keeps the location suggestions above the photos */}
          <div className="relative z-10 flex flex-col items-start gap-6">
            <div className="flex flex-col font-extrabold tracking-tight leading-tight text-4xl sm:text-5xl xl:text-6xl">
              <h1 className="text-primary">{t("buySell")}</h1>
              <h1>{t("anythingYouWant")}</h1>
            </div>
            <p className="max-w-xl text-base sm:text-lg text-muted-foreground">
              {t("discoverEndlessPossibilitiesAt")} {companyName}{" "}
              {t("goToMarketplace")}
            </p>
            <div className="space-between gap-2 w-full max-w-xl rounded-full bg-white p-2 ltr:pl-3 rtl:pr-3 shadow-xl shadow-primary/15 ring-1 ring-primary/15 transition focus-within:ring-2 focus-within:ring-primary">
              <LandingAdEditSearchAutocomplete
                saveOnSuggestionClick={false}
                setSelectedLocation={setSelectedCity}
              />
              <div className="flex items-center gap-2 shrink-0">
                {IsBrowserSupported && (
                  <button
                    className="flex items-center justify-center size-11 rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary/20"
                    onClick={() => setIsLocationModalOpen(true)}
                  >
                    <GpsFixIcon size={22} weight="fill" />
                  </button>
                )}
                <button
                  className="flex items-center justify-center gap-2 h-11 min-w-11 md:px-5 rounded-full bg-primary text-white font-semibold transition-opacity hover:opacity-90"
                  onClick={handleSearchLocation}
                >
                  <MagnifyingGlassIcon size={20} weight="bold" />
                  <span className="hidden md:block">{t("search")}</span>
                </button>
              </div>
            </div>
            <CustomLink
              href="/"
              className="group flex items-center gap-2 font-semibold text-primary"
            >
              <span className="whitespace-nowrap">{t("skip")}</span>
              <ArrowRightIcon size={16} className="rtl:scale-x-[-1] transition-transform ltr:group-hover:translate-x-1 rtl:group-hover:-translate-x-1" weight="bold" />
            </CustomLink>
          </div>
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {HERO_COLUMNS.map((images, column) => (
              <div
                key={column}
                className={`flex flex-col gap-3 sm:gap-4 ${column === 1 ? "lg:translate-y-8" : ""}`}
              >
                {images.map((image, row) => (
                  <CustomImage
                    key={row}
                    src={image}
                    width={320}
                    height={400}
                    sizes="(max-width: 1024px) 33vw, 220px"
                    className={`w-full aspect-4/5 object-cover rounded-2xl sm:rounded-3xl shadow-lg shadow-primary/10 ${row > 0 ? "hidden sm:block" : ""}`}
                    alt={`landing page image ${column * 2 + row + 1}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
      <LocationModal
        key={`${IsLocationModalOpen}-location-modal`}
        IsLocationModalOpen={IsLocationModalOpen}
        setIsLocationModalOpen={setIsLocationModalOpen}
      />
    </>
  );
};

export default AnythingYouWant;

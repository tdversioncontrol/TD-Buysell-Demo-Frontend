'use client'
import { useEffect, useState } from "react"
import { toast } from "sonner"
import CustomImage from "@/components/common/CustomImage"
import NoData from "@/components/empty-states/NoData"
import { Button } from "@/components/ui/button"
import { useTranslation } from "@/lang/useTranslation";
import { categoryApi, getParentCategoriesApi } from "@/lib/api";
import PageHero from "@/components/common/PageHero"
import BuyPackage from "@/features/subscription/BuyPackage"
import TypeSelect from "@/components/common/TypeSelect"
import { getModuleBySlug } from "@/store/slices/settingSlice"
import FreeAdListingPlaceholder from "@/features/subscription/FreeAdListingPlaceholder"
import { getIsLoggedIn } from "@/store/slices/authSlice"
import { useSelector } from "react-redux"
import { useParams, useSearchParams } from "next/navigation"
import Loader from "@/components/common/Loader"
import { ArrowLeftIcon, CaretRightIcon, GlobeIcon, PencilSimpleLineIcon, SquaresFourIcon, TrendUpIcon } from "@phosphor-icons/react"

const CategoryRow = ({ image, name, packagesCount, hasChildren, onClick }) => {
    const { t } = useTranslation();
    return (
        <div>
            <button className="flex justify-between items-center gap-2 w-full h-full p-4 rounded-2xl border border-primary/10 bg-white transition hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10" onClick={onClick}>
                <div className="flex items-center gap-2">
                    <CustomImage src={image} alt={name} height={48} width={48} className="size-14 rounded-xl bg-primary/5 p-2 object-contain" />
                    <div className="flex flex-col gap-1 ltr:text-left rtl:text-right">
                        <span className="wrap-anywhere">{name}</span>
                        <span className="text-sm text-muted-foreground">
                            {packagesCount || 0} {t('packages')}
                        </span>
                    </div>
                </div>
                {hasChildren && <CaretRightIcon size={14} weight="bold" className="rtl:scale-x-[-1]" />}
            </button>
        </div>
    )
}

const SelectedCategoryCard = ({ category, onEdit }) => {
    const { t } = useTranslation();
    return (
        <div className="container">
            <h2 className="mt-8 sectionTitle">{t('selectSubscriptionPlan')}</h2>
            <div className="p-4 rounded-2xl mt-6 bg-primary/5">
                <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                        <div className="size-11.25 bg-muted flex items-center justify-center rounded-full">
                            {category ? (
                                <CustomImage
                                    width={28}
                                    height={28}
                                    src={category.image}
                                    alt={category.translated_name}
                                    className="object-contain aspect-square"
                                />
                            ) : (
                                <GlobeIcon className="text-primary size-6" />
                            )}
                        </div>
                        <p>{category ? category.translated_name : t("globalPackage")}</p>
                    </div>
                    <button onClick={onEdit}>
                        <PencilSimpleLineIcon size={18} />
                    </button>
                </div>
            </div>
        </div>
    )
}

const CategoryList = ({ catState, categoryPath, onCategoryClick, onSelect, onBack, onLoadMore }) => {
    const { t } = useTranslation();
    const { items: categories, selfPackagesCount, currentPage, lastPage, isLoading, isLoadMore } = catState
    const currentParent = categoryPath.at(-1)

    return (
        <div className="container mt-8">
            <h2 className="sectionTitle">{t('selectACategory')}</h2>
            <div className="mt-6">
                {currentParent ? (
                    <div className="flex items-center gap-3 mb-6">
                        <button
                            onClick={onBack}
                            className="flex items-center justify-center p-2 rounded-full hover:bg-muted transition-colors"
                            aria-label={t("back")}
                            disabled={isLoading || isLoadMore}
                        >
                            <ArrowLeftIcon size={20} className="rtl:scale-x-[-1]" weight="bold" />
                        </button>
                        <div className="flex items-center gap-1 text-muted-foreground">
                            {categoryPath.map((item, index) => (
                                <span key={item.id} className="text-primary">
                                    {index > 0 && ", "}
                                    {item.translated_name || item.name}
                                </span>
                            ))}
                        </div>
                    </div>
                ) : (
                    <button
                        className="bg-primary/5 p-4 sm:p-5 rounded-2xl mb-4 w-full ltr:text-left rtl:text-right transition-colors hover:bg-primary/10"
                        onClick={() => onSelect(null)}
                    >
                        <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                                <div className="bg-white shrink-0 size-12 rounded-full flex items-center justify-center">
                                    <GlobeIcon className="text-primary size-6" />
                                </div>
                                <div className="flex flex-col gap-1">
                                    <h5 className="font-medium">{t('globalPackage')}</h5>
                                    <p className="text-muted-foreground text-sm">{t('availableForAllCategories')}</p>
                                </div>
                            </div>
                            <div className="bg-primary rounded-full p-2">
                                <CaretRightIcon size={20} weight="bold" className='rtl:scale-x-[-1] text-white' />
                            </div>
                        </div>
                    </button>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                    {isLoading ? (
                        <div className="col-span-full py-28">
                            <Loader className="flex justify-center" />
                        </div>
                    ) : categories.length > 0 ? (
                        <>
                            {currentParent && (
                                <CategoryRow
                                    image={currentParent.image}
                                    name={`${t('allIn')} ${currentParent.translated_name || currentParent.name}`}
                                    packagesCount={selfPackagesCount}
                                    onClick={() => onSelect(currentParent)}
                                />
                            )}
                            {categories.map((category) => (
                                <CategoryRow
                                    key={category.id}
                                    image={category.image}
                                    name={category.translated_name || category.name}
                                    packagesCount={category.packages_count}
                                    hasChildren={category.subcategories_count > 0}
                                    onClick={() => onCategoryClick(category)}
                                />
                            ))}
                        </>
                    ) : (
                        <div className="col-span-full">
                            <NoData title={t('noCategoryFound')} />
                        </div>
                    )}
                </div>

                {!isLoading && lastPage > currentPage && (
                    <div className="text-center mt-6">
                        <Button
                            variant="outline"
                            className="text-sm sm:text-base text-primary w-[256px]"
                            disabled={isLoadMore || isLoading}
                            onClick={onLoadMore}
                        >
                            {isLoadMore ? t("loading") : t("loadMore")}
                        </Button>
                    </div>
                )}
            </div>
        </div>
    )
}

const CategorySelectionSubscription = () => {
    const { t } = useTranslation();
    const searchParams = useSearchParams();
    const listingType = searchParams.get("listing_type");
    const categoryIdParam = searchParams.get("category_id");
    const isLoggedIn = useSelector(getIsLoggedIn)
    // packages are for the module picked in the header switcher
    const { lang: langCode, module: routeModule } = useParams();
    const [selectedPlan, setSelectedPlan] = useState(searchParams.get("plan") === "featured" ? "featured" : "listing")
    const moduleSettings = useSelector((state) => getModuleBySlug(state, routeModule))?.settings
    // a module that sells no listing packages lists for free; unloaded settings aren't "free"
    const isFreeAdListing = moduleSettings?.ad_packages_enabled === false

    const planTypes = [
        moduleSettings?.ad_packages_enabled === true && { type: "listing", Icon: SquaresFourIcon, title: t("adListingPlan"), desc: t("buyCategoryBasedSubscription") },
        moduleSettings?.feature_packages_enabled === true && { type: "featured", Icon: TrendUpIcon, title: t("featuredAdPlan"), desc: t("increaseVisibilityForSpecificAds") },
    ].filter(Boolean)
    const showPlanType = planTypes.length > 1
    // if this module doesn't sell the chosen plan (its card is hidden), use the plan it does sell
    const selectedPlanType = planTypes.find((p) => p.type === selectedPlan) || planTypes[0]
    const plan = selectedPlanType?.type
    const isFeaturedPlan = plan === "featured"

    // ?category_id= (RenewAd) and ?plan= (MakeFeaturedAd, "Buy new plan") deep links go straight to packages
    const [isPlanStep, setIsPlanStep] = useState(showPlanType && !categoryIdParam && !planTypes.some((p) => p.type === searchParams.get("plan")))

    const [catState, setCatState] = useState({ items: [], selfPackagesCount: 0, isLoading: true, isLoadMore: false, currentPage: 1, lastPage: 1 })
    const [categoryPath, setCategoryPath] = useState([])
    const [selectedCategory, setSelectedCategory] = useState({ isSelected: false, category: null })

    // category null = global packages
    const selectCategory = (category) => setSelectedCategory({ isSelected: true, category })
    const clearSelection = () => setSelectedCategory({ isSelected: false, category: null })

    useEffect(() => {
        if (isPlanStep) return;
        setCategoryPath([]);
        clearSelection();
        if (isFeaturedPlan || isFreeAdListing) return;
        if (categoryIdParam) {
            preselectCategory(categoryIdParam);
        } else {
            loadLevel(null);
        }
    }, [langCode, isLoggedIn, isPlanStep]);

    // Returns success, so callers move the breadcrumb only after the level loads.
    const loadLevel = async (parent, page = 1) => {
        setCatState((prev) => ({ ...prev, ...(page > 1 ? { isLoadMore: true } : { isLoading: true }) }))
        try {
            const res = await categoryApi.getCategory({
                category_id: parent?.id ?? null,
                page,
            })
            if (res?.data?.error !== false) {
                toast.error(res?.data?.message)
                return false
            }
            const level = res.data.data
            const items = level?.data || []
            setCatState((prev) => ({
                ...prev,
                items: page > 1 ? [...prev.items, ...items] : items,
                selfPackagesCount: res.data.self_category?.packages_count || 0,
                currentPage: level?.current_page ?? 1,
                lastPage: level?.last_page ?? 1,
            }))
            return true
        } catch (error) {
            console.log("Category fetch error:", error)
            toast.error(t("somethingWentWrong"))
            return false
        } finally {
            setCatState((prev) => ({ ...prev, isLoading: false, isLoadMore: false }))
        }
    }

    const preselectCategory = async (id) => {
        let path = [];
        try {
            setCatState((prev) => ({ ...prev, isLoading: true }));
            const res = await getParentCategoriesApi.getParentCategories({ child_category_id: id });
            if (res?.data?.error === false) {
                path = res.data.data || [];
            }
        } catch (error) {
            console.log("Error pre-selecting category:", error);
        }
        // Load the level the category sits in (root if unresolved), so editing the selection shows its siblings.
        await loadLevel(path.at(-2));
        if (path.length > 0) {
            setCategoryPath(path.slice(0, -1));
            selectCategory(path.at(-1));
        }
    }

    const handleCategoryClick = async (category) => {
        if (category.subcategories_count > 0) {
            if (await loadLevel(category)) setCategoryPath((prev) => [...prev, category])
        } else {
            selectCategory(category)
        }
    }

    const handleBack = async () => {
        if (await loadLevel(categoryPath.at(-2))) setCategoryPath((prev) => prev.slice(0, -1))
    }

    const handleLoadMore = () => loadLevel(categoryPath.at(-1), catState.currentPage + 1)

    return (
        <>
            <PageHero items={[{ name: t("subscription") }]} title={t("subscription")} />
            {isPlanStep ? (
                <div className="container mt-8">
                    <div className="max-w-4xl mx-auto">
                        <TypeSelect
                            label={t("selectSubscriptionType")}
                            types={planTypes}
                            selectedType={plan}
                            onSelectType={setSelectedPlan}
                            onNext={() => setIsPlanStep(false)}
                        />
                    </div>
                </div>
            ) : (
                <>
                    {showPlanType && (
                        <div className="container mt-8 flex flex-col gap-2">
                            <p className="font-medium text-muted-foreground sm:text-black text-sm sm:text-xl">{t("selected")}</p>
                            <button
                                className="flex items-center gap-2 p-2 rounded-full border border-primary bg-primary/10 text-primary text-base font-medium w-fit"
                                onClick={() => setIsPlanStep(true)}
                            >
                                <selectedPlanType.Icon size={18} />
                                {selectedPlanType.title}
                            </button>
                        </div>
                    )}
                    {isFeaturedPlan ? (
                        <>
                            <BuyPackage isFeaturedPlan listingType={listingType} />
                            {/* listing is free here, so featured is the only plan; say why listing is missing */}
                            {isFreeAdListing && (
                                <div className="container flex flex-col gap-4 mt-8">
                                    <h1 className="text-2xl font-bold tracking-tight">{t("adListingPlan")}</h1>
                                    <FreeAdListingPlaceholder className="mt-0" />
                                </div>
                            )}
                        </>
                    ) : isFreeAdListing ? (
                        <div className="container">
                            <FreeAdListingPlaceholder />
                        </div>
                    ) : selectedCategory.isSelected ? (
                        <>
                            <SelectedCategoryCard category={selectedCategory.category} onEdit={clearSelection} />
                            <BuyPackage categoryId={selectedCategory.category?.id} listingType={listingType} />
                        </>
                    ) : (
                        <CategoryList
                            catState={catState}
                            categoryPath={categoryPath}
                            onCategoryClick={handleCategoryClick}
                            onSelect={selectCategory}
                            onBack={handleBack}
                            onLoadMore={handleLoadMore}
                        />
                    )}
                </>
            )}
        </>
    )
}

export default CategorySelectionSubscription

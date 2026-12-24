'use client';
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogTitle,
} from "@/components/ui/dialog";
import { useNavigate } from "@/hooks/useNavigate";
import { WarningCircleIcon } from "@phosphor-icons/react";
import { useTranslation } from "@/lang/useTranslation";

const PackageRequiredModal = ({ open, onClose, categoryId, customMessage = null }) => {
    const { navigate } = useNavigate();
    const { t } = useTranslation();

    const handleSubscribe = () => {
        onClose();
        navigate(`/subscription?category_id=${categoryId}`);
    };

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="max-w-90 sm:max-w-100 [&>button]:hidden p-0! overflow-hidden border-none shadow-2xl">
                {/* Accessible but visually hidden title/description */}
                <DialogTitle className="sr-only">{t("noPackage")}</DialogTitle>
                <DialogDescription className="sr-only">{t("subscribeBeforeAdListing")}</DialogDescription>

                <div className="p-6">
                    <div className="flex flex-col items-center text-center gap-4">
                        <div className="size-20 rounded-full bg-muted flex items-center justify-center">
                            <WarningCircleIcon className="size-14 text-primary" />
                        </div>
                        <h3 className="font-semibold text-lg">{t("noPackage")}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            {customMessage || t("subscribeBeforeAdListing")}
                        </p>
                    </div>
                    <div className="flex gap-3 mt-6 pt-6 border-t font-medium">
                        <DialogClose asChild>
                            <Button variant="outline" className="flex-1 bg-muted hover:bg-muted/80">{t('cancel')}</Button>
                        </DialogClose>
                        <Button className="flex-1" onClick={handleSubscribe}>
                            {t('subscribe')}
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default PackageRequiredModal;

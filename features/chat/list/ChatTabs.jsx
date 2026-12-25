import { useTranslation } from "@/lang/useTranslation";
import CustomLink from "@/components/common/CustomLink";
import { cn } from "@/lib/utils";

const TABS = ["selling", "buying"];

const ChatTabs = ({ activeTab, counts }) => {
  const { t } = useTranslation();
  return (
  <div className="m-3 flex items-center gap-1 rounded-full bg-primary/10 p-1">
    {TABS.map((tab) => (
      <CustomLink
        key={tab}
        href={`/chat?activeTab=${tab}`}
        scroll={false}
        className={cn(
          "py-2.5 flex-1 flex items-center justify-center gap-1.5 text-center rounded-full text-sm font-semibold transition-colors",
          activeTab === tab && "bg-white text-primary shadow-sm"
        )}
      >
        {t(tab)}
        {counts?.[tab] > 0 && (
          <span className="flex items-center justify-center bg-primary text-white rounded-full min-w-5 h-5 px-1 text-xs">
            {counts[tab]}
          </span>
        )}
      </CustomLink>
    ))}
  </div>
  );
};

export default ChatTabs;

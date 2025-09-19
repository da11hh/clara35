import { useIsMobile } from "@/hooks/use-mobile";
import HeaderNavigation from "./HeaderNavigation";
import MobileHeader from "./MobileHeader";
import BottomNav from "./BottomNav";

interface PageShellProps {
  children: React.ReactNode;
}

const PageShell = ({ children }: PageShellProps) => {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <>
        <MobileHeader />
        <main className="pt-14 pb-20 min-h-screen">
          {children}
        </main>
        <BottomNav />
      </>
    );
  }

  return (
    <>
      <HeaderNavigation />
      <main className="pt-16 min-h-screen">
        {children}
      </main>
    </>
  );
};

export default PageShell;
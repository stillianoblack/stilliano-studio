import { MoreWorkSection } from "../MoreWorkSection";

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <MoreWorkSection />
    </>
  );
}

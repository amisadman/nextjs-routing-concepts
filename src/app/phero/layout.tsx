export default function Layout({
  children,
  analytics,
  team,
}: {
  children: React.ReactNode;
  analytics: React.ReactNode;
  team: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex flex-row justify-around">
        {analytics}
        {team}
      </div>

      {children}
    </div>
  );
}

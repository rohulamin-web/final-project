import { UserTable } from "@/components/dashbord/user/user-Table";
import PageTile from "@/components/share/dashboard/pageTile";

export default function Users() {
  return (
    <>
      <PageTile title="System User" />

      <UserTable />
    </>
  );
}

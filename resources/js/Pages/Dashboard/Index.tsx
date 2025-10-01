import { Button } from "@/components/ui/button"
import AppShell from "@/Layout/AppShell";


export default function Index() {
  return (
    <>
    <div>
      <h1 className="text-3xl">Dashboard</h1>

         <Button variant="destructive" className="ml-2">Delete</Button>
    </div>
    </>
  )
}

Index.layout = (page: React.ReactNode) => <AppShell title="Dashboard">{page}</AppShell>;

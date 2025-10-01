import Container from "@/components/custom/Container";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { Head, Link, useForm, usePage,  } from "@inertiajs/react";
import { toast } from "sonner";

export type AppShellProps = {
  children: React.ReactNode;
  title: string;
};
export default function AppShell({ children, title }: AppShellProps) {
  const { props } = usePage();
  const auth = props.auth as { user: { name: string, email: string } };
  const form = useForm();
  const handleLogout = () => {
    form.post('/logout', {
      preserveScroll: true,
      preserveState: true,
      onSuccess: () => {
        toast.success('Logout successful', {
          description: 'You have been logged out of TaskHub+, see you again!',
        })
      },
      onError: () => {
        toast.error('Logout failed', {
          description: 'Please try again later.',
        })
      },

      showProgress: true,
    });
  }

  return (
    <>
      <Head title={title} />

      <header>
        <nav className="border-b bg-neutral-100">
          <Container className="flex items-center h-16">
            <h1 className="font-bold">TaskHub+ | Welcome, {auth.user.email}</h1>

            <div className="flex items-center ml-auto space-x-4">
              <Link href="/dashboard" className="px-3 py-2 rounded hover:bg-neutral-200">Dashboard</Link>
              <Link href="/tasks" className="px-3 py-2 rounded hover:bg-neutral-200">Tasks</Link>
              <Button variant="destructive" className="ml-4" isLoading={form.processing} onClick={handleLogout}>Logout</Button>
            </div>
          </Container>
        </nav>
      </header>


      <main className="mt-6 mb-8 overflow-x-hidden">
        <Container>
          {children}
        </Container>
      </main>

      <Toaster richColors theme="light" position="top-center" />
    </>
  );

}
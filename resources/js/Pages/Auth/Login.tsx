import { Head, useForm, usePage } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Toaster } from "@/components/ui/sonner";
import {toast} from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function Login() {
  const page = usePage();
  
  const form = useForm({
    email: "",
    password: "",
  })

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    form.post('/login', {
      onSuccess: () => {
       toast.success('Login successful', {
        description: 'Welcome to TaskHub+',
       })
      },
      onError: (err) => {
        toast.error('Login failed', {
          description: 'Please check your credentials and try again.',
        });
      },
    });
  }

  return (
    <>
      <Head title="Login" />
      <section className="flex min-h-screen flex-col items-center justify-center bg-background relative">
        <img src="/images/background.jpg" alt="TaskHub+" className="min-w-screen min-h-screen absolute top-0 left-0" />
        <Card className="w-full  max-w-md z-10">
          <CardHeader>
            <CardTitle>Login to your account - TaskHub+</CardTitle>
            <CardDescription>
              Enter your email below to login to your account
            </CardDescription>
          </CardHeader>
            <form onSubmit={handleSubmit}>
          <CardContent>
              <div className="flex flex-col gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    value={form.data.email}
                    onChange={(e) => form.setData('email', e.target.value)}
                    required
                  />
                  <p className="text-sm text-red-500" >
                    {form.errors.email}
                  </p>
                </div>
                <div className="grid gap-2">
                  <div className="flex items-center">
                    <Label htmlFor="password">
                      Password
                    </Label>
                  </div>
                  <Input
                    id="password"
                    type="password"
                    value={form.data.password}
                    onChange={(e) => form.setData('password', e.target.value)}
                    placeholder="Your password"
                    required
                  />
                  <p className="text-sm text-red-500">
                    {form.errors.password}
                  </p>
                </div>
              </div>
          </CardContent>
          <CardFooter className="flex-col gap-2">
            <Button type="submit" className="w-full" isLoading={form.processing}>
              Login
            </Button>
          </CardFooter>
            </form>
        </Card>
      </section>

      <Toaster richColors theme="light" position="top-center" />
    </>
  );
}

import { Badge, BadgeProps } from "@/components/ui/badge";
import { Button } from "@/components/ui/button"
import dayjs from 'dayjs'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import AppShell from "@/Layout/AppShell";
import { Task } from "@/lib/types/Task";
import { router, useForm, usePage } from "@inertiajs/react";
import { Check } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { TooltipProvider } from "@radix-ui/react-tooltip";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";
import React from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";


export default function Index() {
  const { props } = usePage();
  const tasks = props.tasks as Task[]
  const form = useForm()
  const formCreate = useForm({
    title: '',
    description: '',
    priority: '',
    due_date: '',
  })

  const [openModal, setOpenModal] = React.useState<boolean>(false)
  const [sortDue, setSortDue] = React.useState<string>('asc')
  const [statuses, setStatuses] = React.useState<number[]>([])
  const [priorities, setPriorities] = React.useState<string[]>([])

  const handleStatusFilter = (value: number) => {

    setStatuses(prev => {
      if (prev.includes(value)) {
        return prev.filter(v => v !== value)
      } else {
        return [...prev, value]
      }
    })
  }

  const handlePriorityFilter = (value: string) => {

    setPriorities(prev => {
      if (prev.includes(value)) {
        return prev.filter(v => v !== value)
      } else {
        return [...prev, value]
      }
    })
  }

  const handleSortDue = (value: string) => {
    setSortDue(value)
  }
  const handleDoneTask = (taskId: number) => {
    form.put(`/tasks/${taskId}/selesaikan`, {
      onSuccess: () => {
        toast.success('Task selesai', {
          description: 'Task berhasil diselesaikan',
        })
      },

      onError: () => {
        toast.error('Task gagal diselesaikan', {
          description: 'Task gagal diselesaikan',
        })
      },

      replace: true,
      preserveState: true,
      preserveScroll: true,
    })
  }

  const handleSubmitCreateTask = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    formCreate.post('/tasks', {
      onSuccess: () => {
        toast.success('Task berhasil dibuat', {
          description: 'Yeayy, Task berhasil dibuat',
        })
        setOpenModal(false);
      },

      onError: () => {
        toast.error('Task gagal dibuat', {
          description: 'Pastikan Inputan anda sudah sesuai',
        })
        setOpenModal(false);
      },

      replace: true,
      preserveState: true,
      preserveScroll: true,
    })

    formCreate.reset();
  }

  React.useEffect(() => {
    router.get('/tasks', {
      is_done: statuses,
      priority: priorities,
      deadline: sortDue
    },
      {
        replace: true,
        preserveState: true,
        preserveScroll: true,
      })
  }, [statuses, priorities, sortDue])

  return (
    <>
      <h1 className="mb-5 text-4xl font-medium">Tasks</h1>

      <div className="flex justify-between gap-8">
        <div className="space-y-2">
          <h3 className="font-medium text">Filter By Status:</h3>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <input type="checkbox" className="w-4 h-4" id="done" onChange={() => handleStatusFilter(1)} checked={statuses.includes(1)} />
              <Label htmlFor="done">Selesai</Label>
            </div>
            <div className="flex items-center gap-1">
              <input type="checkbox" id="yet" className="w-4 h-4" onChange={() => handleStatusFilter(0)} checked={statuses.includes(0)} />
              <Label htmlFor="yet">Belum Selesai</Label>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="font-medium text">Filter By Priority:</h3>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <input type="checkbox" className="w-4 h-4" id="rendah" onChange={() => handlePriorityFilter('Rendah')} checked={priorities.includes('Rendah')} />
              <Label htmlFor="rendah">Rendah</Label>
            </div>
            <div className="flex items-center gap-1">
              <input type="checkbox" className="w-4 h-4" id="sedang" onChange={() => handlePriorityFilter('Sedang')} checked={priorities.includes('Sedang')} />
              <Label htmlFor="sedang">Sedang</Label>
            </div>
            <div className="flex items-center gap-1">
              <input type="checkbox" className="w-4 h-4" id="Tinggi" onChange={() => handlePriorityFilter('Tinggi')} checked={priorities.includes('Tinggi')} />
              <Label htmlFor="Tinggi">Tinggi</Label>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="font-medium text">Sort By Deadline:</h3>
          <RadioGroup defaultValue="asc" className="flex items-center gap-3" onValueChange={(value) => handleSortDue(value)}>
            <div className="flex items-center gap-1">
              <RadioGroupItem value="asc" id="asc" />
              <Label htmlFor="asc">Ascending</Label>
            </div>
            <div className="flex items-center gap-1">
              <RadioGroupItem value="desc" id="desc" />
              <Label htmlFor="desc">Descending</Label>
            </div>
          </RadioGroup>
        </div>
        <div className="flex justify-end">
          <Button onClick={() => setOpenModal(true)}>Tambah Task</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 mt-6 md:grid-cols-2 lg:grid-cols-3">
        {tasks.map((task) => (
          <Card key={task.id}>
            <CardHeader className="pb-0">
              <CardTitle>{task.title}</CardTitle>
              <CardDescription>
                {task.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="relative pt-2 space-y-3">
              <div className="space-x-1 text-sm">
                <span className="text-neutral-500">Status:</span> <Badge variant={task.is_done ? 'done' : 'yet' as BadgeProps['variant']}>{task.is_done ? 'Selesai' : 'Belum Selesai'}</Badge>
              </div>
              <div className="space-x-1 text-sm">
                <span className="text-neutral-500">Priority:</span> <Badge variant={task.priority as BadgeProps['variant']}>{task.priority}</Badge>
              </div>
              <div className="space-x-1 text-sm">
                <span className="text-neutral-500">Deadline:</span> <Badge>{dayjs(task.due_date).format('DD/MM/YYYY')}</Badge>
              </div>

              <TooltipProvider delayDuration={200}>
                {!task.is_done && (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button isLoading={form.processing} onClick={() => handleDoneTask(task.id)} title="Selesaikan Task!" className="absolute bottom-4 right-4 mt-0 rounded-full h-[40px] w-[40px]">
                        <Check />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Selesaikan Task!</p>
                    </TooltipContent>
                  </Tooltip>
                )}
              </TooltipProvider>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog defaultOpen={false} open={openModal} onOpenChange={(open) => setOpenModal(open)}>
        <DialogContent className="sm:max-w-[625px]">
          <form onSubmit={handleSubmitCreateTask}>
            <DialogHeader>
              <DialogTitle>Create your Task!</DialogTitle>
              <DialogDescription>
                Make sure to check all the fields.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="title">Title - Prefix name of user who created the task</Label>
                <Input
                  id="title"
                  type="text"
                  placeholder="Belajar React"
                  value={formCreate.data.title}
                  onChange={(e) => formCreate.setData('title', e.target.value)}
                  required
                />
                <p className="text-sm text-red-500" >
                  {formCreate.errors.title}
                </p>
              </div>

              <div className="grid w-full gap-3">
                <Label htmlFor="description">Your Message</Label>
                <Textarea placeholder="Description" id="description" className="min-h-[200px]" onChange={(e) => formCreate.setData('description', e.target.value)} value={formCreate.data.description} />
                <p className="text-sm text-red-500" >
                  {formCreate.errors.description}
                </p>
              </div>


              <div className="space-y-2">
                <h3 className="text-sm font-medium">Priority</h3>
                <RadioGroup defaultValue="asc" className="flex items-center gap-3" onValueChange={(value) => formCreate.setData('priority', value)}>
                  <div className="flex items-center gap-1">
                    <RadioGroupItem value="Rendah" id="Rendah" />
                    <Label htmlFor="Rendah">Rendah</Label>
                  </div>
                  <div className="flex items-center gap-1">
                    <RadioGroupItem value="Sedang" id="Sedang" />
                    <Label htmlFor="Sedang">Sedang</Label>
                  </div>
                  <div className="flex items-center gap-1">
                    <RadioGroupItem value="Tinggi" id="Tinggi" />
                    <Label htmlFor="Tinggi">Tinggi</Label>
                  </div>
                </RadioGroup>
                <p className="text-sm text-red-500" >
                  {formCreate.errors.priority}
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-medium">Due Date / Deadline</h3>
                <input type="date" lang="id" className="p-2 border border-gray-300 rounded-md" value={formCreate.data.due_date} onChange={(e) => formCreate.setData('due_date', e.target.value)} />
                <p className="text-sm text-red-500" >
                  {formCreate.errors.due_date}
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button type="button" onClick={() => setOpenModal(false)} variant="outline">Cancel</Button>
              <Button isLoading={formCreate.processing} type="submit">Save Task</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}

Index.layout = (page: React.ReactNode) => <AppShell title="Tasks">{page}</AppShell>;

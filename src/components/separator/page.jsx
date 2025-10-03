import { Separator } from "@/components/ui/separator"

export function SeparatorDemo() {
  return (
    <div>
      <div className="space-y-1">
        <h4 className="text-3xl leading-none font-bold dark:text-purple-400">Cursos em Destaques</h4>
        <p className="text-muted-foreground text-xl italic">
          Temos uma grande variedade para aumentar a sua produtividade.
        </p>
      </div>
      <Separator className="my-4" />
      <div className="flex h-5 items-center space-x-4 text-sm">
      </div>
    </div>
  )
}

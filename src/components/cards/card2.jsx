import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Cardimgdescription
} from "@/components/ui/card"

export function CardDemo2() {
  return (
    <Card className="w-full max-w-sm overflow-hidden rounded-xl bg-card text-card-foreground flex flex-col hover:shadow-xl dark:hover:shadow-[0_4px_10px_rgba(255,255,255,0.2)] transition-transform duration-300 hover:scale-105 cursor-pointer">

      <div className="relative">
        <img src="2.jpg" alt="Curso" className="w-full h-48 object-cover rounded-t-xl" />
        <span className="absolute left-3 top-3 bg-yellow-600/90 text-white text-xs font-medium px-2 py-1 rounded-md shadow-md backdrop-blur-sm">
          2 horas
        </span>
      </div>


      <CardContent>
        <CardHeader>
          <CardDescription className="text-sm text-yellow-500 font-medium mb-5 text-center">
            Aprenda a estudar de forma mais eficiente e rápida!

          </CardDescription>
        </CardHeader>

        <ul className="text-sm text-gray-600 space-y-1 mb-4 dark:text-white">
          <li>• Técnicas para melhorar a concentração</li>
          <li>• Gestão eficaz do tempo</li>
          <li>• Ferramentas digitais produtivas</li>
        </ul>

        <div className="flex justify-center mb-4">
          <span className="text-yellow-400">★★★★☆</span>
          <span className="ml-2 text-sm text-gray-300">(82 avaliações)</span>
        </div>
      </CardContent>

      <CardFooter className="flex flex-col gap-2 px-6 pb-6 pt-0">
        <Button type="submit" className="w-full cursor-pointer bg-yellow-600 hover:bg-yellow-700 text-white">
          Ver mais
        </Button>
        <Button variant="nova2" className="w-full">
          Obter agora
        </Button>
      </CardFooter>



    </Card>
  )
}

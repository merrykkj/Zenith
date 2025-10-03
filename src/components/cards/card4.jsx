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

export function CardDemo4() {
    return (
        <Card className="w-full max-w-sm overflow-hidden rounded-xl bg-card text-card-foreground flex flex-col shadow-sm transition-transform duration-300 hover:scale-105 hover:shadow-xl dark:hover:shadow-[0_4px_10px_rgba(255,255,255,0.2)] cursor-pointer">

            <div className="relative">
                <img src="1.jpg" alt="Curso" className="w-full h-48 object-cover rounded-t-xl" />
                <span className="absolute left-3 top-3 bg-purple-600/90 text-white text-xs font-medium px-2 py-1 rounded-md shadow-md backdrop-blur-sm">
                    2 horas
                </span>
            </div>


            <CardContent>
                <CardHeader>
                    <CardDescription className="text-sm text-purple-500 font-medium mb-5 text-center">
                        Aumente sua produtiviade!

                    </CardDescription>
                </CardHeader>

                <ul className="text-sm text-gray-600 space-y-1 mb-4 dark:text-white">
                    <li>• Ferramentas digitais para foco e produtividade eficiente</li>
                    <li>• Planejamento e gestão de tarefas online</li>
                    <li>• Estratégias digitais para memorizar conteúdos</li>


                </ul>

                <div className="flex justify-center mb-4 ">
                    <span className="text-yellow-400">★★★★☆</span>
                    <span className="ml-2 text-sm text-gray-300">(61 avaliações)</span>
                </div>
            </CardContent>

            <CardFooter className="flex flex-col gap-2 px-6 pb-6 pt-0">
                <Button type="submit" className="w-full cursor-pointer bg-purple-600 hover:bg-purple-700 text-white">
                    Ver mais
                </Button>
                <Button variant="nova" className="w-full">
                    Obter agora
                </Button>
            </CardFooter>



        </Card>
    )
}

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

export function CardDemo() {
    return (
        <Card className="w-full max-w-sm overflow-hidden rounded-xl bg-card text-card-foreground flex flex-col shadow-sm dark:hover:shadow-[0_4px_10px_rgba(255,255,255,0.5)] transition-transform duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer">

            <div className="relative">
                <img src="4.jpg" alt="Curso" className="w-full h-48 object-cover rounded-t-xl" />
                <span className="absolute left-3 top-3 bg-pink-300/90 text-white text-xs font-medium px-2 py-1 rounded-md shadow-md backdrop-blur-sm">
                    10 horas
                </span>
            </div>


            <CardContent>
                <CardHeader>
                    <CardDescription className="text-sm text-pink-300 font-medium mb-5 text-center">
                        Construa hábitos saudáveis com facilidade!
                    </CardDescription>
                </CardHeader>

                <ul className="text-sm text-gray-600 space-y-1 mb-4 dark:text-white">
                    <li>• Desenvolva hábitos saudáveis diários</li>
                    <li>• Mantenha alimentação equilibrada sempre</li>
                    <li>• Pratique exercícios regularmente</li>

                </ul>

                <div className="flex justify-center mb-4">
                    <span className="text-yellow-400">★★★★</span>
                    <span className="ml-2 text-sm text-gray-300">(48 avaliações)</span>
                </div>
            </CardContent>

            <CardFooter className="flex flex-col gap-2 px-6 pb-6 pt-0">
                <Button type="submit" className="w-full cursor-pointer bg-pink-300 hover:bg-pink-200 text-white">
                    Ver mais
                </Button>
                <Button variant="nova4" className="w-full">
                    Obter agora
                </Button>
            </CardFooter>



        </Card>
    )
}

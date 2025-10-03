import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import Link from "next/link";

const Contact01Page = () => (
  <div id="contato" className="min-h-screen flex items-center justify-center mb-32">
    <div className="text-center">
      <b className="text-muted-foreground uppercase font-semibold text-sm">
        CONTATE-NOS
      </b>
      <h2 className="mt-3 text-2xl md:text-4xl font-semibold tracking-tight">
        Entre em contato
      </h2>
      <p className="mt-4 text-base sm:text-lg text-muted-foreground italic">
        Nossa equipe amigável está sempre aqui para conversar.
      </p>
      <div
        className="max-w-(--breakpoint-xl) mx-auto py-24 grid md:grid-cols-2 lg:grid-cols-3 gap-16 md:gap-10 px-6 md:px-0">
        <div className="text-center flex flex-col items-center">
          <div
            className="h-12 w-12 flex items-center justify-center bg-primary/5 dark:bg-primary/10 text-primary rounded-full">
            <MailIcon />
          </div>
          <h3 className="mt-6 font-semibold text-xl">Email</h3>
          <p className="mt-2 text-muted-foreground">
            Nossa equipe amigável está aqui para ajudar.
          </p>
          <Link
            className="mt-4 font-medium text-primary"
            href="mailto:akashmoradiya3444@gmail.com">
            akashmoradiya3444@gmail.com
          </Link>
        </div>
        <div className="text-center flex flex-col items-center">
          <div
            className="h-12 w-12 flex items-center justify-center bg-primary/5 dark:bg-primary/10 text-primary rounded-full">
            <MapPinIcon />
          </div>
          <h3 className="mt-6 font-semibold text-xl">Escritório</h3>
          <p className="mt-2 text-muted-foreground">
            Venha nos cumprimentar na sede do nosso escritório.
          </p>
          <Link
            className="mt-4 font-medium text-primary"
            href="https://map.google.com"
            target="_blank">
            Rua das Flores, 1200 <br /> 
          </Link>
        </div>
        <div className="text-center flex flex-col items-center">
          <div
            className="h-12 w-12 flex items-center justify-center bg-primary/5 dark:bg-primary/10 text-primary rounded-full">
            <PhoneIcon />
          </div>
          <h3 className="mt-6 font-semibold text-xl">Telefone</h3>
          <p className="mt-2 text-muted-foreground">Seg-Sex das 8h às 17h.</p>
          <Link
            className="mt-4 font-medium text-primary"
            href="tel:akashmoradiya3444@gmail.com">
            +1 (555) 000-0000
          </Link>
        </div>
      </div>
    </div>
  </div>
);

export default Contact01Page;

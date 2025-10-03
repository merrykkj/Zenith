import { Separator } from "@/components/ui/separator";
import {
  DribbbleIcon,
  GithubIcon,
  TwitchIcon,
  TwitterIcon,
} from "lucide-react";
import Link from "next/link";

const footerLinks = [
  {
    title: "Overview",
    href: "#",
  },
  {
    title: "Features",
    href: "#",
  },
  {
    title: "Pricing",
    href: "#",
  },
  {
    title: "Careers",
    href: "#",
  },
  {
    title: "Help",
    href: "#",
  },
  {
    title: "Privacy",
    href: "#",
  },
];

const Footer05Page = () => {
  return (
    <footer className="border-t">
      <div className="max-w-screen-xl mx-auto px-6 xl:px-0">
        <div className="py-12 flex flex-col items-center">
          <Link href="/">
            <img src="/quarta.png" className="h-28 w-auto block dark:hidden" />
            <img src="/primeira.png" className="h-28 w-auto hidden dark:block" />
          </Link>

          <ul className="mt-6 flex items-center gap-4 flex-wrap">
            {footerLinks.map(({ title, href }) => (
              <li key={title}>
                <Link href={href} className="text-muted-foreground hover:text-foreground">
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Separator />
        <div
          className="py-8 flex flex-col-reverse sm:flex-row items-center justify-between gap-x-2 gap-y-5 px-6 xl:px-0">
          <span className="text-gray-500">
            &copy; {new Date().getFullYear()}{" "}
            <a href="/" target="_blank" className="text-blue-600 hover:underline">
              Zenith
            </a>
            . Todos os direitos reservados
          </span>

          <div className="flex items-center gap-5 text-muted-foreground">
            <Link href="#" target="_blank"><TwitterIcon className="h-5 w-5" /></Link>
            <Link href="#" target="_blank"><DribbbleIcon className="h-5 w-5" /></Link>
            <Link href="#" target="_blank"><TwitchIcon className="h-5 w-5" /></Link>
            <Link href="#" target="_blank"><GithubIcon className="h-5 w-5" /></Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer05Page;

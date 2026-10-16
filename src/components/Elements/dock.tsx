import Image from "next/image";
import { Mail } from "lucide-react";
import { Dock, DockIcon } from "@/components/magicui/dock";
import GithubIcon from "@/components/Icons/github";
import linkedInIcon from "@/components/Icons/linkedin.png";

export function DockDemo() {
  return (
    <div className="relative">
      <Dock direction="middle">
        <DockIcon>
          <a href="https://github.com/rifdoalam" target="_blank" rel="noreferrer" aria-label="GitHub" className="flex size-full items-center justify-center">
            <GithubIcon />
          </a>
        </DockIcon>
        <DockIcon>
          <a href="https://www.linkedin.com/in/rifdo-shah-alam-7777871b6/?lipi=urn%3Ali%3Apage%3Ad_flagship3_nlsearch_srp_jobs%3BKM7oeyzmQOK4bPUfRjANLg%3D%3D" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="flex size-full items-center justify-center">
            <Image src={linkedInIcon} alt="" className="size-6 rounded" />
          </a>
        </DockIcon>
        <DockIcon>
          <a href="mailto:rifdoalam@gmail.com" aria-label="Email Rifdo" className="flex size-full items-center justify-center">
            <Mail className="size-6" aria-hidden="true" />
          </a>
        </DockIcon>
      </Dock>
    </div>
  );
}
